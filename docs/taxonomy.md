# Knowledge taxonomy

> Nordlicht GmbH is a fictional company. This standard is part of a portfolio project and contains no real company data.

| | |
|---|---|
| Standard | KM-01 |
| Owner | Knowledge Management (Operations Team) |
| Applies to | Every entry in the Nordlicht company brain |
| Version | 1.2 |
| Last reviewed | 2026-12-17 |
| Next review | 2027-06-17 |

## 1. Purpose

The company brain only works if people and AI agents can trust what they find. This standard makes every entry look the same and land in exactly one place. It defines:

- the five categories and how to choose between them
- the fields every entry has
- the confidentiality levels
- the status values

How to write a good note, and when an entry needs a review, is described in the [contributor guidelines](contributor-guidelines.md).

## 2. Categories

Every entry has exactly one category. There are five.

### People

Working at Nordlicht, from the first day to the last.

- **Belongs here:** onboarding, offboarding, vacation and other leave, sick leave, working hours, remote work, training, benefits, salary and payslips.
- **Goes elsewhere:** setting up your laptop and accounts (IT & Access), getting travel costs back (Finance).
- **Typical owner:** People Team

### IT & Access

Digital tools and who may use them.

- **Belongs here:** accounts and permissions, requesting access to a system, passwords and multi-factor authentication, laptops and phones, software, VPN, security rules for devices and data.
- **Goes elsewhere:** building keys and badges (Operations), buying hardware outside the standard kit (Finance).
- **Typical owner:** IT Service Desk

### Finance

Money the company spends, pays back or receives.

- **Belongs here:** expense claims, travel cost reimbursement, the company card, purchase approvals, invoices, budgets.
- **Goes elsewhere:** salary and payslips (People), booking a trip (Operations).
- **Typical owner:** Finance Team

### Operations

How the company runs day to day.

- **Belongs here:** offices and facilities, building access and badges, meeting rooms, travel booking, suppliers and service providers, mail and shipping, safety and emergency procedures.
- **Goes elsewhere:** getting travel costs back (Finance), access to digital systems (IT & Access).
- **Typical owner:** Operations Team

### Product

What Nordlicht builds and sells.

- **Belongs here:** product features, releases, roadmap principles, pricing, how to report a bug, how customer issues reach the product team.
- **Goes elsewhere:** internal tools that are not part of the product (IT & Access).
- **Typical owner:** Product Team

### 2.1 Choosing between categories

1. Ask what the reader wants to do, not which words the note uses. "My laptop broke on a business trip" is about getting a working laptop, so it is IT & Access, not Operations.
2. Money that an employee gets back, or that leaves the company, is Finance, even when the cause is a People or IT topic.
3. Digital access is IT & Access. Physical access (keys, badges, doors) is Operations.
4. One entry, one topic. If a note covers two topics, split it into two entries.
5. If a note still does not fit one category clearly, follow the review rules in the [contributor guidelines](contributor-guidelines.md).

## 3. Entry fields

Every entry has these fields. "Set by" says who fills a field: the author in the capture form, the AI agent from the note, the workflow with fixed rules, or the data store when the entry is saved.

| Field | Format | Rules | Set by |
|---|---|---|---|
| `id` | number | Unique, never reused. | Data store |
| `title` | text, at most 80 characters | Says what the entry answers, for example "How to request VPN access". No dates, no names of people. | AI agent |
| `category` | one of the five categories | Exactly one, spelled as in section 2. | AI agent |
| `summary` | text, at most 3 sentences | Plain language. Makes sense without the original note. No personal data. | AI agent |
| `tags` | list, at most 5 | Lowercase, words joined with hyphens (`remote-work`). No duplicates, no category names. | AI agent |
| `owner` | text | The team or role that keeps the entry correct, not a single person. If the note names no team, the typical owner of the category. | AI agent |
| `review_date` | date, `YYYY-MM-DD` | Date of capture plus 6 months. | Workflow |
| `confidentiality` | `public`, `internal` or `restricted` | See section 4. | AI agent |
| `status` | `published` or `needs_review` | See section 5. | Workflow |
| `review_reason` | text | Empty for `published` entries. For `needs_review`: the rule number and one sentence, for example "R2: the number of years is missing." | Workflow or AI agent |
| `author` | text | Who submitted the note. | Author |
| `department` | text | The author's department. | Author |
| `source_note` | text | The original note, unchanged, so a reviewer can check the AI agent's work. | Author |
| `createdAt` | date and time | When the entry was saved. | Data store |
| `updatedAt` | date and time | When the entry was last changed, for example by a reviewer. | Data store |

## 4. Confidentiality levels

| Level | Who may read it | Typical content | Served to AI agents |
|---|---|---|---|
| `public` | Anyone, also outside the company | Office addresses, public holidays, company values | Yes |
| `internal` | All Nordlicht employees | Most processes and policies | Yes |
| `restricted` | Only the owning team | Personal data, salaries, security details, legal matters | No, never |

- `internal` is the default.
- When in doubt, choose the higher level. Lowering it later is easy; taking back information that has leaked is not.
- An entry that links a named employee to private information (health, salary, performance) is always `restricted`.

## 5. Status

| Status | Meaning | Served to AI agents |
|---|---|---|
| `published` | Complete and clear. Ready to use. | Yes, unless `restricted` |
| `needs_review` | Information is missing or unclear. Someone from the owning team must check it. | No |

The workflow sets the status using the review rules in the [contributor guidelines](contributor-guidelines.md). A reviewer who fixes an entry sets it to `published`.

Only entries that are `published` and not `restricted` reach AI agents. This rule is built into the serve workflow, not left to the agent.

## 6. Changing this standard

- Categories change rarely. A new category means every existing entry must be checked again.
- Propose a change as a pull request against this file. Knowledge Management decides.
- Record every change in the version history below.

## Version history

| Version | Date | Change |
|---|---|---|
| 1.2 | 2026-12-17 | Data store fields named as the data store names them: `createdAt`, plus the new `updatedAt`. |
| 1.1 | 2026-12-17 | Added `review_reason`. `owner` falls back to the category's typical owner. |
| 1.0 | 2026-12-17 | First version. |
