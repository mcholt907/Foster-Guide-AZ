---
name: add-knowledge-chunk
description: Add or update youth-facing facts on the live site (rights, court, resources, crisis lines, documents, Find Answers questions) with sources, English and Spanish text, reading level, and age bands. Use for any content change in web/src/data.
---

# Add or update content

Done means: a young person can act on it safely, it says the same thing in English and Spanish, it is checked against an official source, and the checks at the end pass.

## Where it goes

| Content | File |
| ------- | ---- |
| Rights | `web/src/data/rights.ts` |
| Court stages, case questions, who's on your team | `web/src/data/court.ts` |
| Organizations and programs | `web/src/data/resources.ts` (keep entries flat; the validator reads this file with regexes) |
| Crisis lines | `CRISIS_PINS` in `web/src/data/constants.ts` |
| Documents youth need | `web/src/data/docs.ts` |
| Future page (getting ready for adult life, all age bands) | `web/src/data/future.ts` |
| Find Answers questions | `web/src/data/questions.ts` |

Copy the shape of a nearby entry; the types are in the same file. `server/src/data/` fed the retired AI chat. Change it only when asked to by name, using the `KnowledgeChunk` type in `server/src/types/index.ts`.

## Reading level

- 10-12: 4th grade at most, short sentences, no unexplained acronyms
- 13-15: 6th grade at most, plain language
- 16-17: 6th grade at most, define any term on first use
- 18-21: 6th grade at most, with complete information, including program names and phone numbers

## Age bands

- Extended Foster Care and Education and Training Voucher content: leave out 10-12
- Crisis and safety content: all four bands
- Court process content: all four bands

## Facts

- Check every phone number, deadline, age limit, and statute against the official source, not memory or older copy in this repo. If you can't confirm something, leave it out and say so.
- Don't print a date that changes each year, such as the Education and Training Voucher deadline. Say how to find this year's date.
- Cite the law or policy for legal claims, for example `A.R.S. §8-529(A)(2)`.
- Set `lastVerified` to today (`YYYY-MM-DD`) on files that carry it, and only when you really checked the entry.
- Name the source you checked in the commit message.

## Checks

From the repo root: `npx tsx scripts/validate-content.ts`, then `cd web && npm test`.
