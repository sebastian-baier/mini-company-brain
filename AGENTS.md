# Agent instructions

Rules for every AI tool and every person working in this repository. The project brief comes first, the shared rules from ai-template are in the block at the end.

## Project: Mini Company Brain (n8n + MCP)

### Purpose

A small public portfolio project about internal context engineering: a "company brain" so people and AI agents can rely on structured, governed company knowledge. It must show information architecture (taxonomy, templates, contributor guidelines), turning fragmented notes into reliable context, operating a SaaS platform with APIs, governance (review before publishing, access levels) and MCP.

### Scope

1. Workflow "capture": an n8n Form Trigger takes a free-text note plus author and department. An AI Agent node (Anthropic Claude) turns it into a fixed template:
   - title
   - category, from a fixed taxonomy: People, IT & Access, Finance, Operations, Product
   - summary, at most 3 sentences
   - tags, at most 5, lowercase
   - owner
   - review_date, today plus 6 months
   - confidentiality: public, internal or restricted

   If a required field is missing or the note is ambiguous, status = needs_review, otherwise status = published. Store entries in an n8n Data Table (or a Google Sheet if Data Tables are not available).
2. Workflow "serve": an MCP Server Trigger exposes two tools to AI agents: `search_knowledge(query, category optional)` and `get_entry(id)`. Only entries with status published and confidentiality other than restricted are returned. Claude Code connects to it as an MCP client.
3. Seed data: 12 to 15 fictional notes for a fictional company "Nordlicht GmbH" (onboarding, vacation, IT access, expenses, remote work). Some notes are deliberately messy or incomplete to show the review path. No real company data.
4. Workflow "chat" (added after the first release): an n8n Chat Trigger with an AI Agent that reads the knowledge base through the MCP Client Tool, connected to the serve workflow. People ask questions in n8n's built-in chat and get the same governed answers as Claude Code.

### Repository layout

- `AGENTS.md`: single source of context for AI agents (this brief, rules, decisions)
- `CLAUDE.md`: one line `@AGENTS.md`
- `README.md`: for recruiters, written last: what it does, screenshots of both workflows, a simple architecture diagram, how to import the workflows, how to connect Claude Code via MCP, and a short section "How this repo is set up for AI agents"
- `LEARNINGS.md`: running notes on what was hard and what I would do differently
- `docs/taxonomy.md` and `docs/contributor-guidelines.md`: the information architecture, written like real internal standards
- `workflows/*.json`: exported n8n workflows without credentials
- `seed/notes.md`: the fictional notes; `seed/test-results.md`: what each test run returned
- `.mcp.json.example` and `scripts/mcp-auth-header.mjs`: how Claude Code connects to the serve workflow, without secrets in the repo (the real `.mcp.json` is local and gitignored)

### Non-goals

No vector database, no custom UI, no production hardening, no authentication beyond what n8n provides.

### How we work together

- Plan first: propose a step-by-step plan and wait for my approval before building.
- One small step at a time: say what comes next and why, then wait for my go before the next step.
- You propose, I decide. Prompts, rules and docs are drafts until I accept them.

### Who builds what

- You cannot use the n8n editor. I build the workflows in n8n and export them to `workflows/`; you review the exported JSON.
- You draft the system prompt of the AI Agent node from the docs in `docs/`. I test it with the seed notes and decide whether it stays.
- You propose the review rules (when a note goes to needs_review), each with a one-sentence reason. I accept, reject or change each rule; only accepted rules go into the docs.
- You draft the seed notes, the docs in `docs/` and the README. I read every diff.

### Rules

- Small steps, commit after each working step.
- No real company data. Secrets only in n8n credentials or `.env`, never in the repo. Export workflows without credentials.
- All repository files in English.

### Done when

Both workflows run, Claude Code answers three example questions through MCP (one of them must hit a restricted or needs_review entry and correctly get nothing), the README has screenshots, and the repo is public on GitHub.

### Decisions

Record decisions here, newest first, one line each with the date.

- 2026-12-18: Add the workflow "chat", so n8n is both the MCP server and an MCP client. It uses n8n's built-in chat, not a custom UI, so the non-goals still hold. If the chat is made public, it needs Basic Auth, because every message costs API credits.

- 2026-12-18: The working agreement in this file keeps only the project rules; personal working preferences live outside the repo.

- 2026-12-18: The MCP URL is written directly into a local, gitignored `.mcp.json` (copied from the committed `.mcp.json.example`), because `${N8N_MCP_URL}` from the `env` block in `.claude/settings.local.json` was not expanded in `.mcp.json` (was: URL from that `env` block).
- 2026-12-18: Claude Code connects to the serve workflow through `.mcp.json`. The bearer token stays only in `.env` and is read by `scripts/mcp-auth-header.mjs` (`headersHelper`), so it is not committed and not in Claude Code's environment. Agents never run that script, because it prints the token.
- 2026-12-18: Before an exported workflow is committed, remove `credentials` blocks and `webhookId` values, so the public repo neither names n8n credentials nor reveals the live form and MCP URLs.
- 2026-12-18: The agent writes the system prompt of the AI Agent node (was: the user writes it).
- 2026-12-17: The agent proposes the review rules and the user decides on each one (was: the user writes them).
- 2026-12-17: Run on n8n Cloud and store entries in an n8n Data Table (no Google Sheet fallback).
- 2026-12-17: Keep `.claude/` (the security guard from ai-template) local: it is listed in `.git/info/exclude` and was removed from the first commit, so it never reaches the public repo.

<!-- ai-template:rules:start - managed by ai-template; change it there, not here -->
## Agent rules (from ai-template)

These rules apply to every AI tool and every person working in this repository.

### Project boundary

- Work only inside this repository. Temporary files go to the session's scratch folder if the tool has one (Claude Code: the scratchpad), never into the repository.
- Do not read, list, search or write anything outside the repository unless the user asks for it or this file names a folder that may be read. If a task seems to need something outside, ask the user in chat first and say why.
- For web research use the tool's own web search and fetch tools. Do not reach the internet with shell commands or inline code (curl, wget, Invoke-WebRequest) unless the user asks. Installing the project's own packages is fine.
- No system changes: no global installs, no registry, no scheduled tasks, no settings outside the repository.

### Shell commands

- Never use `cd` (or `Set-Location`, `pushd`) in shell commands. Run commands from the repository root with relative paths, or use flags such as `git -C <dir>` and `npm --prefix <dir>`.

### Security guard

- `.claude/settings.json` and `.claude/hooks/guard.mjs` come from ai-template and are installed by the user. Do not edit, revert or question them; when they change, the commit message says why.
- In Claude Code the guard checks every tool call: work inside the repository runs; leaving it, pushing and network commands ask the user; credentials and `.env` files are denied. When a call is denied, do not try another way: tell the user what is blocked.
- Never read `.env` files. `.env.example` has the variable names.
<!-- ai-template:rules:end -->
