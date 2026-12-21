# Content Re-verification Report

> **Generated:** 2026-12-21  
> **Mode:** Applied  
> **Stale entries checked:** 45

This is an automated check. It loads each entry's web page and looks for the phone number we have stored. Nobody called any number. The script never changes a phone number, and it only updates `lastVerified` for entries in the "Confirmed" section below.

## Summary

| Result | Count |
|:---|:---|
| Confirmed (`lastVerified` updated) | 29 |
| Needs human review: possible phone number change | 1 |
| Not confirmed (`lastVerified` left unchanged) | 15 |
| URL redirects auto-corrected | 0 |
| URL redirects needing human review | 0 |

## Needs human review: possible phone number change

The stored number was **not** found on the page, and other numbers were. Nothing was changed. Call or check the organization before editing the data file — a number found on a page may be a fax line, another office, or an unrelated business.

| Entry id | Name | Stored number | Number(s) found on page | Source URL | File |
|:---|:---|:---|:---|:---|:---|
| `sala` | Southern Arizona Legal Aid | 1-800-248-6789 | (520) 623-9461 | `https://www.sazlegalaid.org/` | `web/src/data/resources.ts` |

## Not confirmed (lastVerified left unchanged)

A person needs to check each of these, fix the data file if needed, and set `lastVerified` by hand.

| Entry id | Name | Stored number | URL | Why it was not confirmed | Last verified | File |
|:---|:---|:---|:---|:---|:---|:---|
| `911` | 911 Emergency | 911 | — | Entry has no URL for this script to check — a person must verify it | 2026-11-09 | `web/src/data/constants.ts` |
| `dcs` | AZ DCS Child Abuse Hotline | 1-888-SOS-CHILD, 1-888-767-2445 | `https://dcs.az.gov/about/contact` | Page returned HTTP 403 | 2026-11-09 | `web/src/data/constants.ts` |
| `211` | 211 Arizona | 2-1-1 | `https://211arizona.org/` | Page looks like a parked or for-sale domain — page title: "2-1-1 Arizona - A Program of Solari - 2-1-1 Arizona" | 2026-11-12 | `web/src/data/resources.ts` |
| `azfbn` | Arizona Food Bank Network | (602) 528-3434 | `https://azfoodbanks.org/` | Page returned HTTP 403 | 2026-11-12 | `web/src/data/resources.ts` |
| `cls` | Community Legal Services | 1-800-852-9075 | `https://clsaz.org/apply-for-services/` | Page returned HTTP 403 | 2026-11-10 | `web/src/data/resources.ts` |
| `dna-legal` | DNA-People's Legal Services | 1-833-362-1102 | `https://dnalegalservices.org/contact/` | Page returned HTTP 403 | 2026-11-10 | `web/src/data/resources.ts` |
| `dcs-ombudsman` | DCS Office of the Ombudsman | 1-877-527-0765 | `https://dcs.az.gov/resource/complaint-or-disagreement` | Page returned HTTP 403 | 2026-11-12 | `web/src/data/resources.ts` |
| `mercy-care-chp` | Mercy Care DCS Comprehensive Health Plan (CHP) | 1-833-711-0776 | `https://dcs.az.gov/services/chp` | Page returned HTTP 403 | 2026-11-10 | `web/src/data/resources.ts` |
| `az-etv` | Arizona Education and Training Voucher (ETV) and Tuition Waiver | — | `https://fseducation.fostersuccess.org/arizona-etv/` | Page returned HTTP 403 | 2026-11-11 | `web/src/data/resources.ts` |
| `fafsa` | FAFSA — Federal Student Aid | 1-800-433-3243 | `https://studentaid.gov/` | link reachable, but stored number 1-800-433-3243 was NOT found on page (no phone numbers detected) — page title: "Federal Student Aid" | 2026-11-10 | `web/src/data/resources.ts` |
| `arizonaatwork` | ARIZONA(at)WORK — Job Centers | — | `https://arizonaatwork.com/locations` | Page returned HTTP 403 | 2026-11-10 | `web/src/data/resources.ts` |
| `mvd` | Arizona MVD — State ID and Driver License | (602) 255-0072 | `https://azdot.gov/mvd/contact-mvd` | Page returned HTTP 403 | 2026-11-10 | `web/src/data/resources.ts` |
| `ssn-card` | Social Security card | — | — | Entry has no URL for this script to check — a person must verify it | 2026-10-12 | `web/src/data/docs.ts` |
| `state-id` | State ID / driver's license | — | — | Entry has no URL for this script to check — a person must verify it | 2026-10-12 | `web/src/data/docs.ts` |
| `immunizations` | Medical and shot (immunization) records | — | — | Entry has no URL for this script to check — a person must verify it | 2026-10-12 | `web/src/data/docs.ts` |

## URL redirects auto-corrected

None.

## Confirmed

| Entry id | Name | What was confirmed | File |
|:---|:---|:---|:---|
| `988` | 988 Suicide & Crisis Lifeline | link reachable and stored number found on page (988) | `web/src/data/constants.ts` |
| `teen-lifeline` | Teen Lifeline Arizona | link reachable and stored number found on page (602-248-8336) | `web/src/data/constants.ts` |
| `crisis-text` | Crisis Text Line | link reachable and stored number found on page (741741) | `web/src/data/constants.ts` |
| `always` | ALWAYS (legal help) | link reachable with no redirect (entry has no phone number to check) | `web/src/data/constants.ts` |
| `988` | 988 Suicide & Crisis Lifeline | link reachable and stored number found on page (988) | `web/src/data/resources.ts` |
| `az-crisis-line` | Arizona Statewide Crisis Line | link reachable and stored number found on page (1-844-534-4673) | `web/src/data/resources.ts` |
| `teen-lifeline` | Teen Lifeline | link reachable and stored number found on page ((602) 248-8336) | `web/src/data/resources.ts` |
| `trevor` | The Trevor Project | link reachable and stored number found on page (1-866-488-7386) | `web/src/data/resources.ts` |
| `safe-place` | Safe Place — TXT 4 HELP | link reachable with no redirect (entry has no phone number to check) | `web/src/data/resources.ts` |
| `always` | ALWAYS (Arizona Legal Women and Youth Services) | link reachable and stored number found on page ((602) 248-7055) | `web/src/data/resources.ts` |
| `az-ombudsman` | Arizona Ombudsman–Citizens' Aide | link reachable and stored number found on page ((602) 277-7292) | `web/src/data/resources.ts` |
| `fosteringadvocates` | Fostering Advocates Arizona | link reachable with no redirect (entry has no phone number to check) | `web/src/data/resources.ts` |
| `yati` | AHCCCS — Young Adult Transitional Insurance (YATI) | link reachable and stored number found on page ((602) 417-4000) | `web/src/data/resources.ts` |
| `wic` | Arizona WIC | link reachable and stored number found on page (1-800-252-5942) | `web/src/data/resources.ts` |
| `strong-families` | Strong Families AZ Helpline | link reachable and stored number found on page ((602) 345-0471) | `web/src/data/resources.ts` |
| `our-family-reunion-house` | Our Family Services — Reunion House | link reachable and stored number found on page ((520) 320-5122) | `web/src/data/resources.ts` |
| `our-family-young-adults` | Our Family Services — Young Adult Housing | link reachable and stored number found on page ((520) 323-1708) | `web/src/data/resources.ts` |
| `northland` | Northland Family Help Center — Youth Shelter | link reachable and stored number found on page ((928) 527-1800) | `web/src/data/resources.ts` |
| `nac-homebase` | Native American Connections — HomeBase Youth Services | link reachable and stored number found on page ((602) 263-5531) | `web/src/data/resources.ts` |
| `thrive` | Thrive AZ — Aged Out Transitional Housing | link reachable and stored number found on page ((602) 544-9547) | `web/src/data/resources.ts` |
| `newculture` | New Culture AZ | link reachable with no redirect (entry has no phone number to check) | `web/src/data/resources.ts` |
| `azca` | Arizona's Children Association — Young Adult Services | link reachable and stored number found on page (1-800-944-7611) | `web/src/data/resources.ts` |
| `onenten` | one·n·ten | link reachable and stored number found on page ((602) 400-2601) | `web/src/data/resources.ts` |
| `phoenix-indian-center` | Phoenix Indian Center | link reachable and stored number found on page ((602) 264-6768) | `web/src/data/resources.ts` |
| `tucson-indian-center` | Tucson Indian Center | link reachable and stored number found on page ((520) 884-7131) | `web/src/data/resources.ts` |
| `asu-bridging-success` | Bridging Success at Arizona State University | link reachable with no redirect (entry has no phone number to check) | `web/src/data/resources.ts` |
| `ua-fostering-success` | Fostering Success at the University of Arizona | link reachable with no redirect (entry has no phone number to check) | `web/src/data/resources.ts` |
| `affcf` | Arizona Friends of Foster Children Foundation (AFFCF) | link reachable and stored number found on page ((602) 252-9445) | `web/src/data/resources.ts` |
| `vital-records` | Arizona Vital Records — Birth Certificates | link reachable and stored number found on page ((602) 364-1300) | `web/src/data/resources.ts` |

---

*Generated by `scripts/reverify-content.ts`. To clear an unconfirmed entry, verify it yourself, update the data file, and set `lastVerified` to today's date.*
