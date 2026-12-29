# Microcap Managers

Public, source-linked directory of microcap investment managers: table and cards, strategies, reported returns (with period and fee basis) and dated portfolio disclosures. Not a ranking, not investment advice.

- data/managers.json: manager list
- data/enrichment.json: source-checked country and style tags
- data/atlas/discovery.json: discovery leads, shown in the same list tagged "not fully verified"

## What the page count means

The list renders every record in the manager list plus every discovery lead that is not excluded and not already present, as one merged list. Microcap is the default filter and All shows everything. Measured 29 Dec 2026: 138 directory records plus 104 discovery leads, 242 under All and 106 under the default Microcap filter.

Before 29 Dec the build filtered this list to strict Microcap scope, which hid 91 directory records - every Small-cap, Small/Micro-cap and Broader/unclear row, and even the one record spelled "Micro-cap" with a hyphen. The fix is in PR #11, merged as ff69c92.

When a manager record lands on someone who is already a discovery lead, the directory name wins on the page. Prefer the name already showing unless the new one is clearly better, and say so when it changes, because the page is what he reads and a rename is a visible change.

## Which number is the real one

Two pages read this data and they report different totals on purpose. Neither can drift from data/managers.json; the only difference is one extra discovery source.

- Canonical: https://geo-mvp-research.vercel.app/microcap-managers - 312 managers on 29 Dec 2026. It loads data/managers.json from this repository at runtime (microcap-managers/data.js in gdennngiamm/GeoMVP, at the current main sha), then merges data/atlas/discovery.json and the tracker's discoveredManagers, so it is the fuller directory.
- This repository's standalone site, https://microcapmanagers.vercel.app - 242 under All on the same date. Same data, minus the tracker discovery source.

So when someone asks how many managers there are, quote the GeoMVP figure. When someone asks why the two disagree, the answer is the tracker source, not a defect and not a stale deploy.

Data is a copy from the Microcap Atlas research sheet (gdennngiamm/microcap-atlas, import batch 1, 2026-10-19). Public-source data only.

Run: npm install, npm run dev. Build: npm run build. No environment variables, database or sign-in.
