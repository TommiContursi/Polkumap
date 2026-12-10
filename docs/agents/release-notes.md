# Release notes

Part of AGENTS.md, with its authority: AGENTS.md says when to read it.

A release's notes on GitHub say what changed on the pages, for people who
read them and for the map's repository that pins the release.

- One bullet per change people notice: a new page, new words, a new
  picture, a fix. Related changes share one; tests, tooling and docs get
  none, unless they change how the release is built or checked.
- Every bullet is a full sentence that names its page ("The paddling guide's
  pictures load as they come into view").
- Shipped notes stay as they are: a later change gets its own bullet in its
  own release.

## Making a release

A release is an annotated tag on `main`, named by the month and its number
(`v2026.12.1`, then `v2026.12.2`), whose message is the notes:
`git tag -a v2026.12.1 -F notes.md && git push origin v2026.12.1`. The
`check` workflow builds and checks the tagged commit, then the `release` job
makes the GitHub release with `pages.tar.gz` and `pages.tar.gz.sha256`. A tag
off `main` fails, and so does a tag whose release exists: a published archive
never changes. The pages go live when the map's repository pins the tag and
its checksum.
