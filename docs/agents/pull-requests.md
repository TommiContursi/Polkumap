# Pull requests: bringing `main` in, reviews

Part of AGENTS.md, with its authority: AGENTS.md says when to read it.

## Bringing `main` in

A session brings `main` in once, when its PR is next to merge: `git merge
origin/main` and push normally (the repository squash-merges, so the merge
commit never reaches `main`). Never force-push. Once the PR below yours is
squash-merged, merging `main` conflicts on its commits: keep your side if
your branch holds its last commit.

## Reviews before a PR leaves draft

- **The checks pass** on the PR's last commit (the `check` workflow).
- **Offer a review** when a PR changes how the pages are built or checked:
  a fresh session gets only the PR and its planning issue, tries to break
  the change, and comments on the PR. It runs when the user starts it, and
  never holds a PR in draft.
- **`@codex review`.** When a PR leaves draft, comment `@codex review` on it,
  so the automatic review sees the finished change.
- The author answers every review's findings with evidence: fixed (the
  commit), filed (the issue) or not a problem (why).
