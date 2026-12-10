# UI work: mock-ups, one style, motion

Part of AGENTS.md, with its authority: AGENTS.md says when to read it.

- **A new kind of page or part starts as a clickable mock-up,** checked in
  the worst case too (390 px, the smallest phone; 200 % zoom; long Finnish
  words), with the design skills that help. Try as many directions as the
  problem needs and fix what breaks before presenting them. A small visual
  change needs none. The user chooses before it's built.
- **Before showing a build made from a mock-up,** set it beside the mock-up
  element by element at 390 × 844 and 1440 × 900, and list in the PR what
  differs and why (left out, or done better).
- **Build on the design system, and improve it** where a better design is
  worth it. **The design system is one list,** in [DESIGN.md](../../DESIGN.md):
  tokens, parts and rules, each written once. A page adds no styles of its
  own, and DESIGN.md says only what's built: a change that replaces a rule
  removes the old one.
- **Motion** builds on Emil Kowalski's rules, with /animate where motion
  matters to the design. Every movement has a still that says the same thing,
  shown when motion is reduced. A PR that adds or changes motion offers
  /review-animations in its Needs you (only the user can start it), and the
  work goes on meanwhile.
