# Project work log

## 2026-12-29 14:35 +08:00

On codex/verified20 from c6ac21d, added 20 Indian small-cap Direct Growth funds with 20 distinct named managers to data/managers.json. The screen used five-year INR annualized returns above 12% through 28 December, with a named manager and dated equity disclosure. This is a single-market convenience sample. The 20 plan returns average 15.67% by simple arithmetic. Eleven listed managers started by the beginning of the window. Fund performance belongs to the plan, including periods before a manager joined.

Each profile links to its Groww evidence. The site may roll forward. The table preserves the scheme codes and the inputs checked on 29 December. The comparison uses Groww ending NAV and [MFapi](https://api.mfapi.in/mf/147946) historical NAV by scheme code, using (end/start)^(1/5) minus one. It checks the threshold only. HDFC, Edelweiss and Sundaram differ by more than 0.05 percentage points. Cause unresolved. HSBC and LIC lack the start observation in that series. All published figures use the same Groww basis.

| Fund | Named manager | Scheme | Groww 5y | NAV 28 Dec 2021 | NAV 28 Dec 2026 | Check |
|---|---|---|---:|---:|---:|---:|
| [Bandhan Small Cap Fund](https://groww.in/mutual-funds/bandhan-small-cap-fund-direct-growth) | Manish Gunwani | 147946 | 19.50% | 22.88 | 55.779 | 19.51% |
| [Invesco India Small Cap Fund](https://groww.in/mutual-funds/invesco-india-small-cap-fund-direct-growth) | Taher Badshah | 145137 | 21.53% | 22.41 | 59.44 | 21.54% |
| [Nippon India Small Cap Fund](https://groww.in/mutual-funds/nippon-india-small-cap-fund-direct-growth) | Samir Rachh | 118778 | 16.90% | 93.7442 | 204.7036 | 16.91% |
| [Quant Small Cap Fund](https://groww.in/mutual-funds/quant-small-cap-fund-direct-plan-growth) | Ankit A Pande | 120828 | 17.55% | 136.4198 | 306.2773 | 17.56% |
| [Bank of India Small Cap Fund](https://groww.in/mutual-funds/bank-of-india-small-cap-fund-direct-growth) | Alok Singh | 145678 | 17.63% | 28.4 | 63.99 | 17.64% |
| [Axis Small Cap Fund](https://groww.in/mutual-funds/axis-small-cap-fund-direct-growth) | Mayank Hyanki | 125354 | 15.31% | 67.79 | 138.28 | 15.32% |
| [Tata Small Cap Fund](https://groww.in/mutual-funds/tata-small-cap-fund-direct-growth) | Chandraprakash Padiyar | 145206 | 12.35% | 23.0902 | 41.3501 | 12.36% |
| [ITI Small Cap Fund](https://groww.in/mutual-funds/iti-small-cap-fund-direct-growth) | Dhimant Shah | 147919 | 20.18% | 15.5875 | 39.0954 | 20.19% |
| [HDFC Small Cap Fund](https://groww.in/mutual-funds/hdfc-small-cap-fund-direct-growth) | Chirag Setalvad | 130503 | 13.67% | 82.79 | 154.938 | 13.35% |
| [Canara Robeco Small Cap Fund](https://groww.in/mutual-funds/canara-robeco-small-cap-fund-direct-growth) | Shridatta Bhandwaldar | 146130 | 13.08% | 24.04 | 44.46 | 13.09% |
| [HSBC Small Cap Fund](https://groww.in/mutual-funds/hsbc-small-cap-fund-direct-growth) | Venugopal Manghat | 151130 | 15.80% | Unavailable | 103.2834 | Unavailable |
| [ICICI Prudential Small Cap Fund](https://groww.in/mutual-funds/icici-prudential-small-cap-fund-direct-growth) | Rajat Chandak | 120591 | 12.94% | 54.49 | 100.14 | 12.94% |
| [Franklin India Small Cap Fund](https://groww.in/mutual-funds/franklin-india-small-cap-fund-direct-growth) | R Janakiraman | 118525 | 14.57% | 99.9812 | 197.4098 | 14.58% |
| [Edelweiss Small Cap Fund](https://groww.in/mutual-funds/edelweiss-small-cap-fund-direct-growth) | Trideep Bhattacharya | 146196 | 15.60% | 25.869 | 52.462 | 15.19% |
| [UTI Small Cap Fund](https://groww.in/mutual-funds/uti-small-cap-fund-direct-growth) | Nitin Jain | 148618 | 13.42% | 15.7784 | 29.6187 | 13.42% |
| [PGIM India Small Cap Fund](https://groww.in/mutual-funds/pgim-india-small-cap-fund-direct-growth) | Vinay Paharia | 149019 | 12.79% | 11.3 | 20.63 | 12.79% |
| [LIC MF Small Cap Fund](https://groww.in/mutual-funds/lic-mf-small-cap-fund-direct-growth) | Sudhanshu Asthana | 152004 | 16.36% | Unavailable | 40.2845 | Unavailable |
| [SBI Small Cap Fund](https://groww.in/mutual-funds/sbi-small-midcap-fund-direct-growth) | Rama Iyer Srinivasan | 125497 | 13.17% | 114.187 | 212.0757 | 13.18% |
| [Sundaram Small Cap Fund](https://groww.in/mutual-funds/sundaram-smile-fund-direct-growth) | Rohit Seksaria | 119589 | 14.77% | 159.8543 | 319.0927 | 14.83% |
| [DSP Small Cap Fund](https://groww.in/mutual-funds/dsp-blackrock-micro-cap-fund-direct-growth) | Vinit Sambre | 119212 | 16.29% | 118.509 | 252.124 | 16.30% |

### Connections

Compared fund names, identifiers and people with existing directory and discovery data, GeoMVP tracker, letter and X records. Checked reported November equities against those records by name with company suffixes removed. No confirmed same-security link or personal relationship. Coverage is incomplete. Ambit Micro Marvels shares Indian smaller-company exposure. Signia Capital Management named Yatra Online in its December 2025 top ten. Bandhan and UTI disclosed Yatra Online Ltd in November 2026. The [SEC filing](https://www.sec.gov/Archives/edgar/data/1516899/000149315226007434/form6-k.htm) distinguishes parent and Indian subsidiary. No security match assigned. Raymond James is also distinct from Raymond Ltd.

Within the new group, the November top holdings include City Union Bank at Bank of India and Edelweiss, Ather Energy at HSBC and SBI, and Ami Organics at ITI and UTI. These observations say nothing about personal ties.

### Checks before publication

npm test passed 6/6. The first npm run build stopped on a Next.js advisory. The retry built all pages with a warning. npm audit reports moderate severity for Next.js. Dependencies unchanged. All 20 names appeared in the static page payload. GeoMVP at 2b957a1 passed 17/17 microcap-managers tests. Its assembleDirectory returned 265 vs 245 entries with the identical discovery inputs, preserving every previous ID. No changes to the GeoMVP fallback, graph or performance leaderboard. Pending PR, deployment and live checks at this checkpoint.
