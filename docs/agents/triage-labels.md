# Triage labels

Part of AGENTS.md, with its authority: AGENTS.md says when to read it.

The skills speak in terms of five canonical triage roles. This file maps
those roles to the label strings used in this repository.

| Label in mattpocock/skills | Label here        | Meaning                                  |
| -------------------------- | ----------------- | ---------------------------------------- |
| `needs-triage`             | `needs-triage`    | Maintainer needs to evaluate this issue  |
| `needs-info`               | `needs-info`      | Waiting on the reporter for more information |
| `ready-for-agent`          | `ready-for-agent` | Fully specified, ready for an agent      |
| `ready-for-human`          | `ready-for-human` | Requires human implementation            |
| `wontfix`                  | `wontfix`         | Will not be actioned                     |

The issue forms add `needs-triage` to every new report. `ready-for-agent`
lets an agent take the issue, after its claim (AGENTS.md, "Claims and
Hand-overs").
