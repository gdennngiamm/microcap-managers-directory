# Microcap Managers

Public, source-linked directory of microcap investment managers: table and cards, strategies, reported returns (with period and fee basis) and dated portfolio disclosures. Not a ranking, not investment advice.

- data/managers.json: manager list (the site shows strict Microcap scope only)
- data/enrichment.json: source-checked country and style tags
- data/atlas/discovery.json: discovery leads, shown in the same list tagged "not fully verified" (only those whose source says exactly micro-cap)

## What the page count means

The list renders the strict Microcap-scoped records from both files: the manager list and the discovery leads. It is one merged list, not a view of managers.json. So the visible count only moves when a manager appears in neither file. Adding a manager who is already a discovery lead adds no card, and a run that reports "one record added" without saying that is reporting half an event. Measured 24 Dec 2026: 37 directory records plus 68 discovery entries, 105 cards.

When a manager record lands on a manager who is already a discovery lead, the directory name wins on the page. Prefer the name already showing unless the new one is clearly better, and say so when it changes, because the page is what he reads and a rename is a visible change.

Data is a copy from the Microcap Atlas research sheet (gdennngiamm/microcap-atlas, import batch 1, 2026-10-19). Public-source data only.

Run: npm install, npm run dev. Build: npm run build. No environment variables, database or sign-in.

