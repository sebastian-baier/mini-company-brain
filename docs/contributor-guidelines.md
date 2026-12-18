# Contributor guidelines

> Nordlicht GmbH is a fictional company. This standard is part of a portfolio project and contains no real company data.

| | |
|---|---|
| Standard | KM-02 |
| Owner | Knowledge Management (Operations Team) |
| Applies to | Everyone who adds knowledge to the Nordlicht company brain, and everyone who reviews it |
| Related | [KM-01 Knowledge taxonomy](taxonomy.md) |
| Version | 1.1 |
| Last reviewed | 2026-12-18 |
| Next review | 2027-06-17 |

## 1. Purpose

The company brain answers questions from colleagues and from AI agents. An answer is only as good as the entry behind it. These guidelines describe:

- how to write a note that becomes a good entry
- what happens after you submit it
- when an entry is held back for a human review, and how that review works

## 2. Writing a good note

Anyone at Nordlicht can submit a note through the capture form. Write it so that a colleague who started yesterday can act on it.

1. **One topic per note.** Two topics means two notes.
2. **Facts, not guesses.** Give the numbers, the deadlines and who approves. If you are not sure, find out first: a note that says "I think" goes to review.
3. **Say which way is valid.** If there are several ways to do something, say which one applies now.
4. **Name a team, not a person.** "Ask the IT Service Desk" still works after Tom has left.
5. **Only lasting knowledge.** Questions, requests and anything that will not be true in six months go to the chat instead.
6. **Keep personal data out.** Do not mention a colleague's health, salary or performance. If a note really needs such details, it is stored as `restricted` and never reaches AI agents.

| Weak note | Good note |
|---|---|
| laptops are replaced every X years now (new rule?). if yours is older you can get a new one. ask Tom. | Laptops are replaced every 4 years. If yours is older, request a new one with an IT ticket in the category "Hardware". The IT Service Desk handles the request. |

## 3. What happens after you submit

1. You submit the note with your name and department.
2. An AI agent turns it into an entry with the fields from the [taxonomy](taxonomy.md): title, category, summary, tags, owner and confidentiality. It does not guess. If the note does not give a value, the field stays empty.
3. The workflow adds the review date (today plus six months) and checks the review rules in section 4.
4. The entry is saved with status `published` or `needs_review`, together with your original note.
5. AI agents only receive entries that are `published` and not `restricted`.

## 4. Review rules

### 4.1 Principle

When in doubt, an entry goes to `needs_review`. A wrong answer from an AI agent does more harm than an entry that is published a day later.

### 4.2 Required fields

These fields must not be empty: `title`, `category`, `summary`, `owner`, `confidentiality`. `tags` are optional: without them, search is a little weaker, but the entry is not wrong.

If the note names no team, the AI agent uses the typical owner of the category from the taxonomy.

### 4.3 Rules

An entry gets status `needs_review` if at least one rule applies.

| Rule | An entry goes to review when ... | Checked by | Why |
|---|---|---|---|
| R1 | A required field is empty. If no category fits, the AI agent leaves `category` empty, so this rule applies. | Workflow | An entry without a category or content cannot be found or used. |
| R2 | The note has gaps or uncertainty: placeholders instead of facts ("X", "TBD", "???"), or the author says they are unsure ("I think", "not sure", "ask Tom"). | AI agent | An agent would pass on half-knowledge as fact. |
| R3 | The note offers several options without saying which one is valid. | AI agent | An agent could give the wrong option. |
| R4 | The note has two main topics from different categories. A side remark does not count. | AI agent | One entry, one topic. A reviewer splits the note. |
| R5 | The note is not lasting knowledge: a question, a request, an event, a reminder, or a temporary situation that will not be true in six months. | AI agent | It belongs in the chat, not in the company brain. |

"Checked by" matters. The workflow checks its rule the same way every time. The AI agent checks the other rules by judgement, so every change to the rules or to the agent's prompt is tested against the [seed notes](../seed/notes.md) first.

### 4.4 Restricted entries

Restricted entries get no extra review. If no rule applies, they are `published`, but AI agents never receive them (see taxonomy, section 4).

### 4.5 Review reason

Every `needs_review` entry has a `review_reason`: the rule number and one sentence, for example "R2: the number of years is missing." If several rules apply, all of them are listed, separated by semicolons.

## 5. Reviewing an entry

The team named as `owner` reviews its entries with status `needs_review`. If the owner is empty, Knowledge Management assigns one.

1. Read the `review_reason` and the original note in `source_note`.
2. Fix the entry: add the missing facts, choose the right category, or split it into two entries. Ask the author if you need information.
3. If the note is not lasting knowledge (R5), delete the entry.
4. Set the status to `published` and clear the `review_reason`.

## 6. Changing these guidelines

- Propose a change as a pull request against this file. Knowledge Management decides.
- Test every change to the review rules against the seed notes before it is merged. The expected result for each note is in the seed file.
- Record every change in the version history below.

## Version history

| Version | Date | Change |
|---|---|---|
| 1.1 | 2026-12-18 | R5 also covers questions and requests. Found while testing: a question was stored like knowledge. |
| 1.0 | 2026-12-17 | First version. |
