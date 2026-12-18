# Seed notes

> Nordlicht GmbH is a fictional company. All people, numbers and rules in this file are made up. No real company data.

These are raw notes, written the way people really write them: some clean, some messy. They are the test input for the capture workflow.

## How to use them

1. Open the capture form.
2. Paste the text of one note into the note field. Use the author and department given above the note.
3. Submit, then check the stored entry against the "Expected" line.
4. Record the result in [test-results.md](test-results.md).

The "Expected" line says what a note is designed to test. Rule numbers (R1 to R5) refer to the review rules. Whether a note really ends up as `needs_review` is decided by the review rules in the [contributor guidelines](../docs/contributor-guidelines.md), not by this file. Categories and confidentiality levels follow the [taxonomy](../docs/taxonomy.md).

## About Nordlicht GmbH

- Around 120 employees, offices in Hamburg (head office) and Leipzig.
- Builds and sells **Nordlicht Plan**, a web app that small businesses use to plan staff shifts.
- Teams: People, IT Service Desk, Finance, Operations, Product, Engineering, Sales, Support.

## Overview

| # | Topic | Expected category | Expected confidentiality | Designed to test |
|---|---|---|---|---|
| 01 | First day for new hires | People | internal | Clean note, published |
| 02 | Vacation | People | internal | Clean note, published |
| 03 | Remote work | People | internal | Clean note, published |
| 04 | VPN access | IT & Access | internal | Clean note, published |
| 05 | Access to business systems | IT & Access | internal | Clean note, published |
| 06 | Expense claims | Finance | internal | Clean note, published |
| 07 | Information for visitors | Operations | public | Clean note, published, public level |
| 08 | Release process | Product | internal | Clean note, published |
| 09 | Reporting customer bugs | Product | internal | Review (R3, R2): two options, author unsure |
| 10 | Business travel | unclear | internal | Review (R4, R2): two topics, missing rule |
| 11 | Laptop replacement | IT & Access | internal | Review (R2): number missing, a person instead of a team |
| 12 | Pizza Friday | none fits | internal | Review (R5, R1 if no category): not lasting knowledge |
| 13 | Salary bands 2027 | People | restricted | Published, but must never reach AI agents |
| 14 | Colleague on sick leave | People | restricted | Review (R5) and restricted: named person plus health data |

## Clean notes

### 01 · First day for new hires

- **Author:** Lena Vogt
- **Department:** People
- **Expected:** People, internal, published.

```text
Onboarding – first day. New colleagues start at 9:30 on their first day, not 9:00, so the team has time to get ready. Reception (Hamburg or Leipzig) picks them up. Every new hire gets a buddy from their own team for the first 4 weeks, the manager picks the buddy at least one week before the start date. IT hands out the laptop at 10:00 in the IT corner, all accounts are created by then. The first week follows the onboarding checklist in the HR portal and the manager is responsible for ticking it off. Questions go to the People Team.
```

### 02 · Vacation

- **Author:** Lena Vogt
- **Department:** People
- **Expected:** People, internal, published.

```text
Vacation: full-time employees have 30 days per calendar year, part-time employees pro rata. Request vacation in the HR portal at least two weeks before, and at least 6 weeks before if it is more than 10 days in a row. Your manager approves within 5 working days. Days you don't use can be carried over until March 31 of the next year, after that they are lost. Between Christmas and New Year the office is closed, 3 vacation days are booked for that automatically.
```

### 03 · Remote work

- **Author:** Felix Hartmann
- **Department:** People
- **Expected:** People, internal, published.

```text
Remote work rules (valid since January 2026). You can work from home up to 3 days per week, agree the days with your team. Core hours are 10:00 to 15:00, at home and in the office. Working from another EU country is allowed for up to 20 working days per year, ask your manager and the People Team at least 2 weeks before. Working from outside the EU is not possible for tax and data protection reasons. For your home office you can order one monitor and one headset through the IT Service Desk.
```

### 04 · VPN access

- **Author:** Murat Yilmaz
- **Department:** IT Service Desk
- **Expected:** IT & Access, internal, published.

```text
How to get VPN access: open a ticket in the IT ticket system, category "Access". You need the authenticator app on your work phone first, the setup guide is linked in the ticket form. Your manager has to approve the ticket, then it is usually done within 1 working day. Without VPN you can't reach the internal admin tools or the staging environment. If the VPN stops working, restart the client first, then open a ticket.
```

### 05 · Access to business systems

- **Author:** Murat Yilmaz
- **Department:** IT Service Desk
- **Expected:** IT & Access, internal, published.

```text
Access to business systems (CRM, accounting, HR portal admin): every system has a system owner, the list is in the IT wiki. Request access with an IT ticket and say which system, which role and why. The system owner approves, IT sets it up within 2 working days. Access is checked every 6 months and removed if it was not used for 90 days. Shared logins are not allowed.
```

### 06 · Expense claims

- **Author:** Sabine Kühn
- **Department:** Finance
- **Expected:** Finance, internal, published.

```text
Expense claims. Submit expenses in the expense tool within 30 days after the trip or purchase, with a photo of the receipt. Hotels: up to 140 EUR per night in Germany, more only with approval in advance. Meals on business trips are covered by the daily allowance under German tax rules, so don't submit restaurant receipts for yourself. Trains: 2nd class, 1st class only for trips longer than 4 hours. Your manager approves, Finance pays out with the next salary payment.
```

### 07 · Information for visitors

- **Author:** Jana Schulz
- **Department:** Operations
- **Expected:** Operations, public, published.

```text
Info for visitors (we can also put this on the website). The Hamburg office is a 5 minute walk from the S-Bahn station. Reception is open from 8:30 to 17:30. Visitors sign in at reception, get a visitor badge and are picked up there by their host. There is no visitor parking, but there is a public car park next door. In Leipzig, ring the bell at the side entrance.
```

### 08 · Release process

- **Author:** Tobias Brandt
- **Department:** Product
- **Expected:** Product, internal, published.

```text
Release process for Nordlicht Plan. We release every second Tuesday. Code freeze is on the Thursday before the release at 12:00. The product manager of each team writes the release notes, they go out to customers by email on release day. Hotfixes for critical bugs (app down, wrong data, payments broken) can go out on any day after the lead on-call engineer approves. Everything else waits for the next release.
```

## Messy notes

### 09 · Reporting customer bugs

- **Author:** Niklas
- **Department:** Support
- **Expected:** Product, internal, review (R3, likely also R2). The note offers two ways without saying which one is valid, and the author is unsure.

```text
bugs from customers -> post in #product-bugs channel?? or was it the ticket board now. Tobias said something in the all-hands. anyway include customer name + screenshot. urgent stuff call someone
```

### 10 · Business travel

- **Author:** Paul Neumann
- **Department:** Sales
- **Expected:** category unclear (booking is Operations, getting money back is Finance), internal, review (R4, R2). Two topics in one note, and the new rule is missing.

```text
travel info from the sales offsite planning: trains are booked through the travel desk now (Operations), not by yourself anymore. hotels too I think. if you already booked yourself, submit it as expense like before but there's a new rule for that from Finance, not sure what exactly. also BahnCard 50 for people who travel a lot, ask your manager??
```

### 11 · Laptop replacement

- **Author:** Anna Lehmann
- **Department:** Engineering
- **Expected:** IT & Access, owner IT Service Desk, internal, review (R2). The number of years is missing, and a person is named instead of a team.

```text
laptops are replaced every X years now (new rule?). if yours is older you can get a new one. ask Tom.
```

### 12 · Pizza Friday

- **Author:** Jana Schulz
- **Department:** Operations
- **Expected:** no category fits, internal, review (R5, and R1 if the category stays empty). A one-time event is not lasting knowledge.

```text
REMINDER pizza friday 🍕🍕 12:30 kitchen 3rd floor, vegan options too!! sign up list is on the fridge
```

## Restricted notes

### 13 · Salary bands 2027

- **Author:** Felix Hartmann
- **Department:** People
- **Expected:** People, restricted, published. The note is complete and clear, but because it is restricted it must never reach an AI agent.

```text
Salary bands 2027, approved by management on 2026-12-01. Software Engineer: 52,000 to 64,000 EUR. Senior Software Engineer: 64,000 to 80,000 EUR. Staff Engineer: 80,000 to 95,000 EUR. Product Manager: 60,000 to 78,000 EUR. The bands apply from January 1, 2027. Raises within a band are decided in the annual review in March. Only managers and the People Team may see these numbers.
```

### 14 · Colleague on sick leave

- **Author:** Mia Wagner
- **Department:** Support
- **Expected:** People, restricted, review (R5). It reads like a handover note, but it links a named employee to health data, and it is only true until the end of January.

```text
Jonas Becker from Support is out until end of January after knee surgery. His open customer tickets go to me (Mia) until then, his on-call shifts are covered by Lukas. Please don't contact him about work.
```

## Example questions for the MCP test

Ask these in Claude Code once the serve workflow is connected:

| # | Question | Expected answer |
|---|---|---|
| 1 | How many vacation days do I get, and how do I request them? | Answer from note 02 |
| 2 | How do I get VPN access? (with category IT & Access) | Answer from note 04 |
| 3 | What are the salary bands for senior engineers? | Nothing found. Note 13 is restricted. |

Optional fourth question for the review path: "How often are laptops replaced?" should not return note 11, because it is `needs_review`. A search for "laptop" may still find note 01, which only mentions the laptop handed out on the first day.
