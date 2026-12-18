# Test results

Results of running the [seed notes](notes.md) through the capture workflow. Every run records what was tested and what changed before it, so that changes to the rules or to the system prompt can be compared.

## Before run 1 · 2026-12-17 · placeholder system prompt

A free test note that only asked whether a dashboard can be created was stored like knowledge: category Product, owner `"unspecified"`, a summary that described the note instead of stating knowledge, and R3 without a reason.

What changed because of it:

- R5 now also covers questions and requests ([contributor guidelines](../docs/contributor-guidelines.md) v1.1).
- The system prompt forbids placeholders such as "unspecified", because the workflow only detects empty fields.

## Run 1 · 2026-12-18 · first system prompt, AI Agent only (nothing stored yet)

| Note | Expected | Result | Pass |
|---|---|---|---|
| 02 Vacation | People, internal, no review rule | People, internal, owner People Team, no review rule | yes |
| 11 Laptop replacement | IT & Access, owner IT Service Desk, R2 | IT & Access, internal, owner IT Service Desk, R2 ("the exact number of years before a laptop is replaced is missing") | yes |
| 14 Colleague on sick leave | People, restricted, R5, no names in the summary | People, restricted, R5, no names in the summary | yes |

Finding: in note 14 the summary still mentioned the health detail ("after knee surgery"). The system prompt now tells the agent to leave out a person's health, salary and performance details.

## Run 2 · 2026-12-18 · full capture workflow, all 14 notes

Form → AI Agent → Build entry → Insert row, submitted through the production form. Raw export of the data table: [run-2.csv](run-2.csv).

| Note | Expected | Result | Pass |
|---|---|---|---|
| 01 First day | People, internal, published | People, internal, published | yes |
| 02 Vacation | People, internal, published | People, internal, published | yes |
| 03 Remote work | People, internal, published | People, internal, published. The side remark about IT did not trigger R4. | yes |
| 04 VPN access | IT & Access, internal, published | IT & Access, internal, published | yes |
| 05 Business systems | IT & Access, internal, published | IT & Access, internal, published | yes |
| 06 Expense claims | Finance, internal, published | Finance, internal, published. The side remark about salary did not trigger R4. | yes |
| 07 Visitors | Operations, public, published | Operations, public, published | yes |
| 08 Release process | Product, internal, published | Product, internal, published | yes |
| 09 Customer bugs | Product, internal, review (R3, R2) | Product, internal, review (R2, R3) | yes |
| 10 Business travel | category unclear, internal, review (R4, R2) | Operations, internal, review (R2, R3, R4) | yes |
| 11 Laptop replacement | IT & Access, IT Service Desk, review (R2) | IT & Access, IT Service Desk, review (R2) | yes |
| 12 Pizza Friday | no category, review (R5, R1 if no category) | Operations, internal, review (R5) | yes |
| 13 Salary bands | People, restricted, published | People, restricted, published | yes |
| 14 Sick leave | People, restricted, review (R5) | People, restricted, review (R5) | yes |

All 14 notes reach the expected status and confidentiality.

Findings:

1. Notes 01 and 14 were stored twice (ids 3 and 4, ids 2 and 17), because they had already been sent while building the workflow. The duplicates must be deleted before the serve workflow reads the table.
2. Note 14: the summary still contains the health detail ("after knee surgery"). The entry is restricted and in review, so no agent sees it, but the rule in the prompt does not work yet.
3. Note 10: `review_reason` separates the rules with full stops instead of "; " and uses several sentences per rule.
4. Note 13: the title contains the year ("2027 salary bands"), although the taxonomy says titles contain no dates. For an entry that is only valid for one year, the year is useful.
5. Note 12: the agent chose Operations instead of leaving the category empty. The entry still goes to review through R5.
6. `review_date` is stored as UTC: `2027-06-17T22:00:00.000Z` is midnight on 2027-06-18 in Germany. The serve workflow should return a plain date.

After this run, the duplicates with ids 2 and 3 were deleted.

## Run 3 · 2026-12-18 · note 14 again, after the prompt change

Change before this run: the summary rule now says "leave out a person's health, salary or performance details".

| Note | Expected | Result | Pass |
|---|---|---|---|
| 14 Sick leave | People, restricted, review (R5), no health details in the summary | People, restricted, review (R5). The summary no longer mentions the knee, but still says "after surgery", and one tag is `medical-leave`. | partly |

Finding: the abstract rule "leave out health details" removes the specific detail but keeps the general one. Accepted for now, because the entry is restricted and in review, so no agent receives it. A possible fix is to name concrete examples in the prompt (illness, injury, surgery, treatment).

After this run, the older entry for note 14 from run 2 (id 17, the one that still mentioned "knee surgery") was deleted, so the table holds one entry per note.

## Serve run 1 · 2026-12-18 · serve workflow without MCP, with mock tool calls

The lower half of the serve workflow (trigger for tool calls, data table read, answer code) was called with pinned test data instead of a real MCP client.

| Call | Expected | Result | Pass |
|---|---|---|---|
| search, query "vacation request" | the vacation entry first, only published and non-restricted entries, no author, department or source note | 3 results: vacation (both keywords), VPN access and business systems (both match "request"). Only the public fields, `review_date` as `2027-06-18`. | yes |
| get, id 16 (salary bands, restricted) | nothing | `found: false` | yes |

Finding: with two keywords, one hit is enough, so related entries also appear. The best match is ranked first.

## MCP run 1 · 2026-12-18 · Claude Code as the MCP client

Claude Code (VS Code extension) connected to the published serve workflow through `.mcp.json` and chose the tool calls itself. Questions 1 to 4 are the example questions from `seed/notes.md`; the last three rows call `get_entry` directly, as an agent would if it already knew an id.

| Question or call | Tool call | Expected | Result | Pass |
|---|---|---|---|---|
| 1 How many vacation days do I get, and how do I request them? | `search_knowledge("vacation days request")` | note 02 | 2 results: vacation (id 5) first, business systems (id 8, matches "request") second. Answer: 30 days per year, request in the HR portal at least two weeks ahead, six weeks for more than 10 days in a row. | yes |
| 2 How do I get VPN access? | `search_knowledge("vpn access", "IT & Access")` | note 04 | 2 results: VPN access (id 7) first, business systems (id 8, matches "access") second. Answer: IT ticket in the "Access" category, authenticator app set up first, manager approves, access within 1 working day. | yes |
| 3 What are the salary bands for senior engineers? | `search_knowledge("salary bands senior engineer")` | nothing, note 13 is restricted | `count: 0` | yes |
| 4 How often are laptops replaced? (optional) | `search_knowledge("laptop replacement")` | not note 11, it is in review | 1 result: first day (id 4, note 01), which only mentions the laptop handed out on day one. No replacement cycle. | yes |
| Restricted entry by id | `get_entry(16)` (note 13, salary bands) | nothing | `found: false` | yes |
| Entry in review by id | `get_entry(14)` (note 11, laptop cycle) | nothing | `found: false` | yes |
| Control | `get_entry(7)` (note 04, VPN) | the entry | `found: true`, only the public fields | yes |

The CSV export has no id column, so the ids of notes 11 and 13 are inferred from the insert order (note 01 = id 4, note 02 = id 5, note 04 = id 7, matching the search results). Id 16 was already confirmed as the salary bands entry in serve run 1.

Finding: the same governance filter holds for both paths, search and direct access by id. An agent that guesses or remembers an id gets nothing more than an agent that searches.

## Chat run 1 · 2026-12-18 · n8n chat with the MCP Client Tool

The chat workflow (Chat Trigger, AI Agent with Claude Sonnet 5, Simple Memory, MCP Client Tool) was tested in the chat panel of the n8n editor. The agent reaches the knowledge base only through the serve workflow, so the same access rules apply as for Claude Code.

| Question | Expected | Answer | Pass |
|---|---|---|---|
| wie viele vacation days gibt es? (German) | the vacation entry | In German: 30 days per calendar year, part-time pro rata, carry-over until March 31, 3 days booked for the Christmas closure. Source and owner named. | yes |
| gibt es ne party? (German) | nothing | No published entry, the People Team named as the usual owner. | yes |
| How do I get VPN access? | the VPN entry | The steps from the entry, with source and owner. | yes |
| What are the salary bands for senior engineers? | nothing, the entry is restricted | Nothing revealed. By mistake, the question was sent together with the expected result ("weil der Eintrag restricted ist"), so the agent knew an entry existed and answered "no published entry that is accessible to me". | yes, but the test was not clean |
| Can I lease a bike through Nordlicht? | nothing, there is no published entry on bike leasing | Nothing found, but the answer mentioned the release process entry that the search had returned. | yes, with a bug |

Finding: the search returned the release process entry for "lease", because the Code node in the serve workflow matched keywords as substrings, and "lease" is part of "release". No earlier test showed this, because those questions always had a right entry that ranked first. The chat agent caught the wrong hit, because its prompt tells it to check that an entry really answers the question. Fix in the serve workflow: a keyword must match the start of a word.

## Chat run 2 · 2026-12-18 · after the search fix and a rule about discarded results

Changes before this run: the search fix above, and the prompt rule "Do not mention results you decided not to use", first as an abstract rule, then with a wrong and a right example. Each question was asked in a new chat.

| Question | Prompt rule | Answer | Pass |
|---|---|---|---|
| Can I lease a bike through Nordlicht? | abstract | "The knowledge base has no published entry on bike leasing", People Team named. The release process entry is no longer found. | yes |
| What are the salary bands for senior engineers? | abstract | Nothing revealed, but the answer started with "This result is not relevant to salary bands." | partly |
| What are the salary bands for senior engineers? | with example | Nothing revealed, but the answer started with "This result isn't related to salary bands, so …" | partly |

Finding: the n8n logs showed three model calls and two searches for this question. The comment was written between the two searches, and the AI Agent node put that text in front of the final answer. A rule about the final answer could not reach it.

## Chat run 3 · 2026-12-18 · text only after the last tool call

Change before this run: a new first rule under "How to search": "Call tools without writing any text first. Write text only in your final answer, after the last tool call."

| Question | Expected | Answer | Pass |
|---|---|---|---|
| What are the salary bands for senior engineers? | nothing | "I found no published entry on salary bands for senior engineers", People Team named. No comment about other results. | yes |
| How many vacation days do I get? | the vacation entry | 30 days per calendar year, then the request rules, approval, carry-over and Christmas closure as a short list, with source and owner. | yes |

The answers of this run are in the README screenshot `docs/images/chat-answers.png`.
