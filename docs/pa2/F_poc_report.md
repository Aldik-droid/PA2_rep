# Proof of concept report (component F)

**Technical question (Sketch 4).** Can the verification gate of patch-coordinator reject harmful patches and accept correct ones, with stable decisions?

**Pass condition.** 10 patches on 5 pages (5 correct, 5 harmful), 3 runs each: all harmful rejected, at least 4 correct accepted, identical decisions.

**Result: passed.** 5/5 correct accepted and 5/5 harmful rejected in each of 3 runs. 4 automated tests, 4 passed (Node.js 22, Playwright 1.63.0, axe-core 4.10.3).

**Method.** A candidate is accepted if the number of findings of the targeted rule falls and no new serious or critical finding (matched by rule identifier and selector) appears.

**Limits.** The fixtures are small static pages. Dynamic pages (risk R5), stable targets after structural changes, Lighthouse, the model, and visual or keyboard effects were not tested. The patches were written by hand. The diff covers single-element changes only.

**Effect on the design.** Selector-scoped patches (ADR-2) and re-scan gating are kept. Matching by selector is not proven for dynamic pages, so snapshots and a stable-target method stay in BI-13.

Code: `poc/`. Run instructions: `poc/README.md`.
