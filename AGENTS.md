# Working on Polkumap

The rules for Claude Code, Codex and any other coding agent. `CLAUDE.md` only
imports this file. Every project rule is here, or in a doc under
`docs/agents/` that a line here names with when to read it. Keep this file
short.

## What this repository is

The public pages of [Polku](https://polkumap.com), an outdoor map and route
planner: the front page, the sport pages and the guides, in English and
Finnish, and later the public's home for reports and ideas. It is **not the
app's source**: the map lives in a private repository, and so does the
planning for these pages.

The pages are published on polkumap.com beside the map, never from GitHub
Pages or a domain of their own. Merging a PR publishes nothing: a release
(a tag) builds an archive, and the map's repository copies a pinned release
beside the map.

## Everything here is public at once

Commits, branch names, PR titles and descriptions, issues and review
comments are public the moment they are pushed.

- **No links into the private repository,** except one: a PR's link to the
  issue it was planned on, for the why. No private paths, issue titles,
  measurements that name private PRs, internal hostnames or secrets.
- **Planning stays private:** plans, decisions, search research, competitors,
  measuring and Hand-overs are issues in the private repository. Work here is
  claimed on that issue, and its Hand-overs go there, in the lines below.
  This repository's issues are only the public's reports and ideas.
- **Commits use the GitHub noreply address** set in this repository's own Git
  config. Never commit with another address.

## The words

- **Every claim comes from `data/features.json`,** with its proof: a section
  of Polku's README and a phrase that stands there, which Polku's tests
  check. A page says what Polku does today; a claim with no proof goes. Every
  number comes from `data/facts.json`, never typed into a page.
- **Confident, without lists of limits beside a feature.** Safety gets at
  most one sentence, where it belongs (water, ice).
- **Finnish is written natively,** never translated word for word: the way a
  Finn writes about the outdoors. English is written the way a native speaker
  writes at work: full, ordinary sentences that sound natural said aloud,
  with the usual word for a thing, the one other apps use.
- **Polku's words are in [CONTEXT.md](CONTEXT.md):** use them.
- **Links are editorial:** connect Polku's name to its map where useful; link
  named projects, people and sources, and prefer relevant views, example routes
  and guides. Make passages understandable in context. No required first
  mention, link count or mechanical heading link. Keep natural prose intact.
- **Never quote the user's chat messages** in the repository, issues or PRs.
  Write what they asked for as a plan or an idea.
- Dates as dates (2026-12-10), never "today" or "last week".

## Code and design

- **Accessibility is the baseline:** WCAG 2.2 AA, keyboard, screen readers,
  enlarged text, reduced motion, and nothing said by colour alone. Think of
  the phone outdoors: one thumb, a small screen, bright sun, a bad network.
- **Every file a page uses is served from polkumap.com,** under the pages'
  own prefix, and no page has an inline script: the map's Content Security
  Policy then needs nothing new.
- **Build and check:** `hugo --panicOnWarning`, then `node tools/check.mjs`
  (the pages' own rules, listed at its top) and `node --test
  tools/check.test.mjs`. CI runs them on every PR.
- **UI work** (anything people see: layout, type, spacing, motion, Poju)
  follows [docs/agents/ui-work.md](docs/agents/ui-work.md).
- **Evaluate tools when they improve the result;** ask the user before
  adding a dependency to the build, and explain its benefit and its cost.
- **The smallest change that fully solves the task.** No option, wrapper or
  setting nobody asked for. Comments say why, in one line, where the code
  can't show it.
- **Where a skill differs from this file, this file wins:** the user decides
  scope and order, progress goes in Hand-overs, a skill's review step runs
  only where docs/agents/pull-requests.md asks for one, a skill this
  repository doesn't have (such as `tdd`) is skipped, and only the user
  merges.

## Pull requests

- Branch from `main`, or from the PR below yours if it isn't merged yet
  ("after #N" in the PR's first line). Never work on another agent's branch
  unless it was handed over.
- **One subject a PR.** The repository squash-merges: the PR's title and
  description become its one commit, so keep the description true as the PR
  changes.
- **Title** says what changes on the pages ("The paddling guide: pictures
  load as they come into view"), not `feat:` or `docs:`.
- **Body:** what changes for people reading the pages, how you tested it,
  what isn't done or is still unknown, and the one link to its planning
  issue. No attribution lines (`Co-Authored-By`, session links).
- **Drafts until verified.** Never push to `main` or merge: the user merges.
  Bringing `main` in and reviews:
  [docs/agents/pull-requests.md](docs/agents/pull-requests.md).
- **Release notes:** [docs/agents/release-notes.md](docs/agents/release-notes.md),
  when a release is made.

## Claims and Hand-overs

- **Claim it first:** a comment on the planning issue with your branch and
  PRs, saying which agent you are (Claude or Codex: all post as the user's
  GitHub account).
- **Lead with what the user must do:** a Hand-over, and the reply that ends a
  piece of work, open with **Needs you** (merge, decide, test, or nothing),
  **Next** and **Left**.
- **A Hand-over at every checkpoint,** on the planning issue: 6–8 short lines
  after those three: who you are and whether the claim is released; branch,
  commit and PR; done; verified, with the exact commands and the commit they
  ran on; not verified; decisions, with links; next step, with the model and
  effort it needs; what to watch out for; noticed, one line each.

## Agent skills

### Issue tracker

GitHub Issues, through `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage roles. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `CONTEXT.md` is the glossary, and a decision is a dated
line in its planning issue's "Decided" list, in the private repository.
