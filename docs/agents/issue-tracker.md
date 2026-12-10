# Issue tracker: GitHub

Part of AGENTS.md, with its authority: AGENTS.md says when to read it.

This repository's issues (`TommiContursi/Polkumap`) are the public's: a
problem on a page, or an idea. Planning, decisions and claims live in the
private repository's issues (AGENTS.md, "Everything here is public at
once"). Use the `gh` CLI for all operations.

- **Create an issue**: `gh issue create --title "..." --body "..."`. Use a
  heredoc for multi-line bodies.
- **Read an issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List issues**: `gh issue list --state open --json number,title,labels`
  with `--label` and `--state` filters.
- **Comment**: `gh issue comment <number> --body "..."`.
- **Labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`.
- **Close**: post the reason with `gh issue comment`, then `gh issue close
  <number>`; or let a PR's "Fixes #n" close it.

A public report that needs work in the map goes to the private repository
as an issue of its own; the public issue says it was passed on and closes.

## Pull requests as a triage surface

**PRs as a request surface: no.** _(Set to `yes` if this repository treats
outside PRs as feature requests; `/triage` reads this flag.)_

GitHub shares one number space across issues and PRs, so a bare `#42` may be
either: resolve with `gh pr view 42` and fall back to `gh issue view 42`.

## When a skill says "publish to the issue tracker"

For planning, create the issue in the private repository; for a public
report, here.

## When a skill says "fetch the relevant ticket"

Read it as in **Read an issue** above.
