#!/usr/bin/env python3
"""Claude Code hook: AGENTS.md's push and merge rules, before a command runs (and a reminder after).

  Refused: a force push (main comes in by a merge).
  Asked:   a push to main (by push.default: under upstream, a branch's push goes to its
           upstream), a glob refspec, a push of --all or --mirror, merging a PR (gh or a
           connector) and turning on auto-merge.
  --after: once `gh pr ready` has run, the reminder to comment `@codex review`.

Reads the hook's JSON on stdin and looks only at each simple command's own words (past env
assignments and wrappers like nohup or timeout 60), so a commit message, an issue body or a heredoc that
quotes one is left alone. A line it can't parse (unbalanced quotes) goes ahead, and so do
commands inside `bash -c`, scripts and `gh api`.
python3 .claude/hooks/guard.py --test runs its own checks.
"""
import json
import os
import re
import shlex
import subprocess
import sys

PUNCT = set('();<>|&')
# Words that run what follows them: wrappers, and the shell's keywords (`if …; then cmd`).
WRAPPERS = {'env', 'command', 'nohup', 'time', 'exec', 'caffeinate', 'timeout', 'nice', 'sudo', 'xargs',
            'if', 'then', 'else', 'elif', 'while', 'until', 'do', '!', '{'}
# shortcut: past these, only options and a number (timeout's 60s, nice's -n 5) are skipped, so
# `sudo -u name git push` isn't seen; widen it if such a form ever comes up.
WITH_ARGS = {'env', 'timeout', 'nice', 'sudo', 'xargs'}
HEREDOC = re.compile(r"<<-?\s*(['\"]?)(\w+)\1([^\n]*)\n(.*?\n)?[ \t]*\2[ \t]*(?=\n|$)", re.S)


def without_comments(command):
    """command with its shell comments dropped: a # that starts a word outside quotes, to the line's end."""
    out, quote, i = [], '', 0
    while i < len(command):
        c = command[i]
        if c == '\\' and quote != "'" and i + 1 < len(command):
            out.append(command[i:i + 2])
            i += 2
            continue
        if quote:
            quote = '' if c == quote else quote
        elif c in '\'"':
            quote = c
        elif c == '#' and (not out or out[-1][-1] in ' \t\n;&|()'):
            while i < len(command) and command[i] != '\n':
                i += 1
            continue
        out.append(c)
        i += 1
    return ''.join(out)


def segments(command):
    """The simple commands in a shell line, as word lists, redirections dropped."""
    # A heredoc's body goes and its opening line stays; a # inside a word (a URL's fragment)
    # isn't a comment, which shlex would take it for; a line ends a command.
    command = HEREDOC.sub(r'<< heredoc\3', command).replace('\\\n', ' ')
    command = without_comments(command).replace('\n', ' ; ')
    lex = shlex.shlex(command, posix=True, punctuation_chars=True)
    lex.whitespace_split = True
    lex.commenters = ''
    seg, out = [], []
    tokens = list(lex)
    i = 0
    while i < len(tokens):
        t = tokens[i]
        if set(t) <= PUNCT and ('<' in t or '>' in t):
            i += 1  # a redirection (shlex glues `&>`, `2>&`): skip its target
        elif set(t) <= PUNCT:
            out.append(seg)  # a separator, glued ones (`);`) too
            seg = []
        elif t.isdigit() and i + 1 < len(tokens) and tokens[i + 1][0] in '<>':
            pass  # a file descriptor before a redirection
        else:
            seg.append(t)
        i += 1
    out.append(seg)
    return [s for s in out if s]


def program(word):
    return os.path.basename(word)


def words(seg):
    """The command and its arguments, past env assignments, wrappers like nohup and keywords like then."""
    i = 0
    while i < len(seg) and ('=' in seg[i] and not seg[i].startswith('-') or seg[i] in WRAPPERS):
        i += 1
        if seg[i - 1] in WITH_ARGS:
            while i < len(seg) and (seg[i].startswith('-') or re.fullmatch(r'\d+(\.\d+)?[smhd]?', seg[i])):
                i += 1
    return seg[i:]


def push_args(seg):
    """(git's -C directory, push's arguments) when seg is a git push, else None."""
    w = words(seg)
    if not w or program(w[0]) != 'git':
        return None
    where, i = None, 1
    while i < len(w) and w[i].startswith('-'):
        if w[i] in ('-C', '-c', '--git-dir', '--work-tree'):
            if w[i] == '-C':
                where = w[i + 1] if i + 1 < len(w) else None
            i += 1
        i += 1
    if i < len(w) and w[i] == 'push':
        return where, w[i + 1:]
    return None


def git_info(cwd, ref):
    """The current branch's name (ref None), or ref's upstream ('' for the current branch's)."""
    a = ['branch', '--show-current'] if ref is None else ['rev-parse', '--abbrev-ref', '--symbolic-full-name', ref + '@{u}']
    r = subprocess.run(['git', '-C', cwd, *a], capture_output=True, text=True, timeout=5)
    return r.stdout.strip() if r.returncode == 0 else ''


def push_default(cwd):
    """'refspec' when a remote.*.push decides a bare push, else push.default (git's own default is simple)."""
    git = lambda *a: subprocess.run(['git', '-C', cwd, 'config', *a], capture_output=True, text=True, timeout=5).stdout.strip()
    return 'refspec' if git('--get-regexp', r'^remote\..*\.push$') else git('push.default') or 'simple'


def judge_push(where, args, cwd, lookup=git_info, default=push_default):
    """('deny' | 'ask' | None, reason) for one git push."""
    valued = {'-o', '--push-option', '--repo', '--receive-pack', '--exec'}
    flags, pos, skip = [], [], False  # an option's value is neither a flag nor a refspec
    for a in args:
        if skip:
            skip = False
        elif a.startswith('-'):
            flags.append(a)
            skip = a in valued
        else:
            pos.append(a)
    dry = False  # the last of --dry-run and --no-dry-run wins
    for f in flags:
        dry = True if f in ('-n', '--dry-run') else False if f == '--no-dry-run' else dry
    if dry:
        return None, ''
    if any(f == '--force' or f.startswith('--force-with-lease') or (not f.startswith('--') and 'f' in f[1:].split('o', 1)[0]) for f in flags) \
            or any(a.startswith('+') for a in pos):
        return 'deny', ('A force push rewrites what others may have fetched. Bring main in with '
                        '`git merge origin/main` and push normally (docs/agents/pull-requests.md, "Bringing main in").')
    if any(f in ('--all', '--mirror', '--branches') for f in flags):
        return 'ask', 'This push sends every branch, main included: only the user says when main changes (AGENTS.md).'
    here = os.path.join(cwd, where) if where else cwd
    mode = default(here)
    if mode == 'refspec' and not pos[1:]:
        return 'ask', 'A configured remote.*.push decides where this push goes, perhaps main: only the user says when main changes (AGENTS.md).'
    upstream = mode == 'upstream'
    # Under upstream, no refspec or a branch's name with no :dst goes to the branch's upstream;
    # otherwise to the branch's own name. HEAD with no :dst goes to the current branch's name.
    for r in pos[1:] or ['']:
        if ':' in r:
            dst = r.split(':', 1)[1]
        elif r in ('HEAD', '@') or (r == '' and not upstream):
            dst = lookup(here, None)
        elif upstream:
            up = lookup(here, r)
            dst = up.split('/', 1)[1] if '/' in up else r
        else:
            dst = r
        if '*' in dst:
            return 'ask', 'A glob refspec can push main with the rest: only the user says when main changes (AGENTS.md).'
        if dst in ('main', 'refs/heads/main'):
            return 'ask', ('This push goes to main: only the user says when main changes (AGENTS.md). '
                           'A branch cut from origin/main tracks it: push with `git push -u origin HEAD`.')
    return None, ''


def gh_args(seg):
    """gh's arguments when seg runs gh, without -R/--repo and its value, which may come first."""
    w = words(seg)
    if not w or program(w[0]) != 'gh':
        return None
    out, skip = [], False
    for a in w[1:]:
        if skip:
            skip = False
        elif a in ('-R', '--repo'):
            skip = True
        elif not a.startswith(('-R=', '--repo=')):
            out.append(a)
    return out


def gh_sub(args):
    """The first two words of a gh command line that aren't flags (pr merge, pr create)."""
    return [a for a in args if not a.startswith('-')][:2]


def is_ready(seg):
    """gh pr ready (not --undo)."""
    a = gh_args(seg)
    return a is not None and gh_sub(a) == ['pr', 'ready'] and '--undo' not in a


def is_merge(seg):
    a = gh_args(seg)
    return a is not None and gh_sub(a) == ['pr', 'merge']


MERGE = 'Only the user merges, or says to (AGENTS.md).'


def judge(event, lookup=git_info, default=push_default):
    tool, inp = event.get('tool_name', ''), event.get('tool_input') or {}
    if tool.endswith(('merge_pull_request', 'set_auto_merge')):
        return 'ask', MERGE
    if tool != 'Bash':
        return None, ''
    try:
        segs = segments(inp.get('command', ''))
    except ValueError:  # unbalanced quotes: leave it to the command itself
        return None, ''
    cwd = event.get('cwd') or os.getcwd()
    asks = []  # every part is looked at: a refusal anywhere wins over a question
    for seg in segs:
        if seg[0] == 'cd' and len(seg) > 1:
            cwd = os.path.join(cwd, os.path.expanduser(seg[1]))
        verdicts = []
        p = push_args(seg)
        if p:
            verdicts.append(judge_push(p[0], p[1], cwd, lookup, default))
        if is_merge(seg):
            verdicts.append(('ask', MERGE))
        for decision, reason in verdicts:
            if decision == 'deny':
                return decision, reason
            if decision == 'ask' and reason not in asks:
                asks.append(reason)
    return ('ask', ' '.join(asks)) if asks else (None, '')


def after(event):
    """PostToolUse: what's due once a command has run (a PR out of draft: @codex review)."""
    try:
        segs = segments((event.get('tool_input') or {}).get('command', ''))
    except ValueError:
        return ''
    if any(is_ready(s) for s in segs):
        return ('The PR has left draft: comment `@codex review` on it now, so the automatic review sees the '
                'finished change (docs/agents/pull-requests.md).')
    return ''


def test():
    on_main = lambda cwd, ref: 'topic' if ref is None else 'origin/main'  # a branch cut from origin/main
    on_own = lambda cwd, ref: 'topic' if ref is None else ('origin/topic' if ref in ('', 'topic') else '')
    bash = lambda c: {'tool_name': 'Bash', 'tool_input': {'command': c}, 'cwd': '/x'}
    cases = [
        ('git commit -m "then git push origin main"', on_own, None),
        ('gh issue comment 1 --body "$(cat <<\'EOF\'\ngit push -f\nIt doesn\'t\nEOF\n)"', on_own, None),
        ('cat > f.md <<EOF\ngit push -f\nEOF\ngh issue comment 1 -F f.md', on_own, None),
        ('cat > f.md <<EOF\nnotes\nEOF\ngit push origin main', on_own, 'ask'),
        ("echo it's", on_own, None),
        ('git push --force', on_own, 'deny'),
        ('git push -uf origin topic', on_own, 'deny'),
        ('git push --force-with-lease origin topic', on_own, 'deny'),
        ('git push origin +topic', on_own, 'deny'),
        ('git push --dry-run origin main', on_own, None),
        ('git push --dry-run --no-dry-run --force origin HEAD:main', on_own, 'deny'),
        ('git push -n --no-dry-run origin main', on_own, 'ask'),
        ('git push --no-dry-run -n origin main', on_own, None),
        ('git push -o --dry-run origin HEAD:main', on_own, 'ask'),
        ('git push -o --force origin topic', on_own, None),
        ('git push origin main', on_own, 'ask'),
        ('git push origin HEAD:main', on_own, 'ask'),
        ('git -C ../w push origin topic:refs/heads/main', on_own, 'ask'),
        ('git push', on_main, 'ask'),
        ('git push origin', on_main, 'ask'),
        ('git push origin topic', on_main, 'ask'),
        ('git push -u origin HEAD', on_main, None),
        ('git push origin other', on_own, None),
        ('echo git push origin main', on_own, None),
        ('git push', on_own, None),
        ('git push -u origin HEAD', on_own, None),
        ('git push origin HEAD:refs/heads/topic', on_main, None),
        ('git push --all', on_own, 'ask'),
        ('gh pr merge 12 --squash', on_own, 'ask'),
        ('gh pr view 12', on_own, None),
        ('cat <<EOF | git push origin main\nbody\nEOF', on_own, 'ask'),
        ('gh --repo TommiContursi/Polkumap pr merge 12 --squash', on_own, 'ask'),
        ('gh -R TommiContursi/Polkumap pr merge 12', on_own, 'ask'),
        ('gh pr merge --repo TommiContursi/Polkumap 12', on_own, 'ask'),
        ('gh --repo=TommiContursi/Polkumap pr merge 12', on_own, 'ask'),
        ('gh issue comment 1 --body "gh pr merge 12"', on_own, None),
        ('# Publish the change\ngit push origin HEAD:main', on_own, 'ask'),
        ('git push \\\n  origin main', on_own, 'ask'),
        ('echo "a # not a comment"\ngit push origin main', on_own, 'ask'),
        ('git commit -m "line one\nline two # x"', on_own, None),
        ('gh issue view https://github.com/x/y/issues/1#issuecomment-2 && git push origin main', on_own, 'ask'),
        ("echo 'a # b'; git push origin main", on_own, 'ask'),
        ('git push origin main # publish', on_own, 'ask'),
        ('echo ok # git push origin main', on_own, None),
        ('while true; do git push origin main; done', on_own, 'ask'),
        ('if true; then echo ok; else gh pr merge 12; fi', on_own, 'ask'),
        ('! git push origin HEAD:main', on_own, 'ask'),
        ('git push origin HEAD:main && git push --force', on_own, 'deny'),
        ('gh pr merge 12 && git push origin main', on_own, 'ask'),
        ('timeout 60 git push --force origin topic', on_own, 'deny'),
        ('nice -n 5 git push -f', on_own, 'deny'),
        ('env -i git push origin main', on_own, 'ask'),
        ("git push origin 'refs/heads/*:refs/heads/*'", on_own, 'ask'),
        ('git push -ofeature=1 origin topic', on_own, None),
    ]
    upstream = lambda cwd: 'upstream'
    simple = [  # this repository's push.default: a branch's name goes to the same name
        ('git push origin topic', on_main, None),
        ('git push', on_main, None),
        ('git push origin main', on_own, 'ask'),
    ]
    bad = [(c, want, got) for c, lookup, want in cases if (got := judge(bash(c), lookup, upstream)[0]) != want]
    simple += [('git push origin', on_own, 'ask', 'refspec'), ('git push origin topic', on_own, None, 'refspec')]
    bad += [(c, want, got) for c, lookup, want, *mode in simple if (got := judge(bash(c), lookup, lambda cwd, m=(mode or ['simple'])[0]: m)[0]) != want]
    for tool in ('mcp__github__merge_pull_request', 'mcp__ccd_pr__set_auto_merge'):
        if judge({'tool_name': tool, 'tool_input': {}})[0] != 'ask':
            bad.append((tool, 'ask', None))
    if not after(bash('gh pr ready 12 && echo ok')) or after(bash('gh pr view 12')) or after(bash('gh pr ready --undo')):
        bad.append(('the reminder after gh pr ready', 'once', 'wrong'))
    for c, want, got in bad:
        print(f'FAIL {c!r}: wanted {want}, got {got}')
    n = len(cases) + len(simple) + 3
    print(f'{n - len(bad)}/{n} ok')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    if sys.argv[1:] == ['--test']:
        test()
    event = json.load(sys.stdin)
    if sys.argv[1:] == ['--after']:
        note = after(event)
        if note:
            print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PostToolUse', 'additionalContext': note}}))
        sys.exit(0)
    decision, reason = judge(event)
    if decision:
        print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PreToolUse',
                                                 'permissionDecision': decision,
                                                 'permissionDecisionReason': reason}}))
