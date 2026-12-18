# Mini Company Brain

Messy internal notes go in. Structured, reviewed knowledge comes out. AI agents and an employee chat query it over MCP, and they only ever see what they are allowed to see.

A small portfolio project about internal context engineering, built with **n8n Cloud**, **Anthropic Claude** and the **Model Context Protocol (MCP)**. All data belongs to the fictional company *Nordlicht GmbH*.

## What it does

1. **Capture.** An employee submits a free-text note in a form. Claude turns it into a fixed template: title, category, summary, tags, owner, review date and confidentiality. Review rules then decide whether the entry is `published` or goes to `needs_review`.
2. **Serve.** An MCP server offers two tools to AI agents: `search_knowledge` and `get_entry`. Only entries that are `published` and not `restricted` leave n8n, and only their public fields.
3. **Ask.** Claude Code connects as an MCP client and answers questions from the knowledge base.
4. **Chat.** Employees ask in n8n's built-in chat. An AI agent there uses the same MCP server as a client, answers only from the entries it receives, names the source and says so when it finds nothing.

Three questions from the test run, asked in Claude Code:

| Question | What came back |
|---|---|
| How many vacation days do I get, and how do I request them? | The vacation entry: 30 days per year, request in the HR portal two weeks ahead, six weeks for more than 10 days in a row. |
| How do I get VPN access? (category IT & Access) | The VPN entry: IT ticket in the "Access" category, authenticator app first, manager approves, access within 1 working day. |
| What are the salary bands for senior engineers? | **Nothing.** The entry exists, but it is `restricted`, so no agent receives it, not even by its id. |

All test runs are recorded in [seed/test-results.md](seed/test-results.md).

## What it shows

- **Information architecture.** A taxonomy with five categories, an entry template and contributor guidelines, written like real internal standards: [docs/taxonomy.md](docs/taxonomy.md) and [docs/contributor-guidelines.md](docs/contributor-guidelines.md).
- **From fragmented notes to reliable context.** The AI agent fills a strict JSON schema and must not guess. A field the note does not give stays empty, and an empty required field sends the entry to review. The one exception is the owner: if the note names no team, the usual team of the category is used.
- **Governance.** Review before publishing, three confidentiality levels and a `review_reason` on every entry in review as an audit trail. The access rule is enforced in the workflow, not left to the agent.
- **Operating a SaaS platform with APIs.** n8n Cloud with Form Trigger, Chat Trigger, AI Agent, Data Tables, credentials, the MCP Server Trigger and the MCP Client Tool.
- **MCP.** One knowledge base that any MCP client can use. n8n is both the server and, in the chat workflow, a client. Claude Code is a second client.
- **Testing AI behaviour.** 14 seed notes, several of them deliberately messy, each with its expected result. Every prompt change was tested against them, and the test questions include ones whose correct answer is "nothing".

## Architecture

```mermaid
flowchart LR
  user([Employee]) -->|free-text note| form
  user -->|question| chatTrigger

  subgraph capture["Workflow: capture"]
    form["Form Trigger"] --> agent["AI Agent<br/>Claude + JSON schema"]
    agent --> build["Build entry<br/>required fields, status, review date"]
  end

  build --> table[("Data Table<br/>knowledge_entries")]

  subgraph serve["Workflow: serve"]
    mcp["MCP Server Trigger<br/>bearer token"] --> tools["search_knowledge<br/>get_entry"]
    tools --> read["Get published entries<br/>filter 1"]
    read --> answer["Answer<br/>filter 2, public fields only"]
  end

  table --> read
  client([Claude Code]) <-->|MCP over HTTP| mcp

  subgraph chat["Workflow: chat"]
    chatTrigger["Chat Trigger"] --> chatAgent["AI Agent<br/>Claude + memory"]
    chatAgent --> mcpClient["MCP Client Tool"]
  end

  mcpClient <-->|MCP over HTTP| mcp
```

The access rule is checked twice: by the Data Table query and again in the code that builds the answer. If someone changes one of the two, the other one still holds. Both clients, Claude Code and the chat, go through the same serve workflow, so neither can see more than the other.

### Capture workflow

![Capture workflow: Form Trigger, AI Agent with Anthropic Chat Model and Structured Output Parser, Build entry, Insert row](docs/images/capture-workflow.png)

### Serve workflow

![Serve workflow: MCP Server Trigger with the tools search_knowledge and get_entry, which call the same workflow: Get published entries, then Answer](docs/images/serve-workflow.png)

### Chat workflow

![Chat workflow: Chat Trigger, AI Agent with Anthropic Chat Model, Simple Memory and MCP Client](docs/images/chat-workflow.png)

The chat answers from the vacation entry with its source, and finds nothing on salary bands, because that entry is `restricted`:

![Chat window: the salary bands question gets "no published entry", the vacation question gets 30 days per year with the request rules and the source](docs/images/chat-answers.png)

## The rules in short

| Status | Confidentiality | Served to AI agents |
|---|---|---|
| `published` | `public` or `internal` | Yes |
| `published` | `restricted` | No, never |
| `needs_review` | any | No |

An entry goes to `needs_review` when one of these rules applies (details in the [contributor guidelines](docs/contributor-guidelines.md#43-rules)):

- **R1:** a required field is empty. Checked by the workflow.
- **R2:** the note has gaps or uncertainty, such as "TBD" or "ask Tom".
- **R3:** the note offers several options without saying which one is valid.
- **R4:** the note has two main topics from different categories.
- **R5:** the note is not lasting knowledge, for example a question, a request or a reminder.

The workflow checks R1 the same way every time. The AI agent checks R2 to R5 by judgement, which is why every prompt change was tested against the seed notes.

## Repository layout

| Path | What it is |
|---|---|
| [`docs/`](docs/) | Taxonomy and contributor guidelines, plus the screenshots |
| [`workflows/`](workflows/) | The exported n8n workflows, without credentials |
| [`seed/notes.md`](seed/notes.md) | The 14 fictional notes with expected results and the example questions |
| [`seed/test-results.md`](seed/test-results.md) | What each test run returned |
| [`.mcp.json.example`](.mcp.json.example), [`scripts/mcp-auth-header.mjs`](scripts/mcp-auth-header.mjs) | How Claude Code connects to the serve workflow |
| [`AGENTS.md`](AGENTS.md) | Context and rules for AI agents working in this repo |
| [`LEARNINGS.md`](LEARNINGS.md) | What was hard and what I would do differently |

## Run it yourself

You need an n8n instance with Data Tables and the MCP Server Trigger (n8n Cloud works), an Anthropic API key, Node.js and Claude Code.

### 1. Data Table

Create a Data Table `knowledge_entries` with these columns. All are strings except `review_date`, which is a date:

`title`, `category`, `summary`, `tags`, `owner`, `review_date`, `confidentiality`, `status`, `review_reason`, `author`, `department`, `source_note`

### 2. Capture workflow

1. Import [workflows/capture.json](workflows/capture.json) (Workflows → Import from File).
2. In **Anthropic Chat Model**, select your Anthropic credential.
3. In **Insert row**, select your `knowledge_entries` table.
4. Publish the workflow, open the form's production URL and submit the notes from [seed/notes.md](seed/notes.md).

### 3. Serve workflow

1. Import [workflows/serve.json](workflows/serve.json).
2. In **Get published entries**, select your `knowledge_entries` table.
3. In both tool nodes, **search_knowledge** and **get_entry**, select this workflow (`serve`) as the workflow to call.
4. In **MCP Server Trigger**, create a Bearer Auth credential with a long random token, and replace the path `replace-with-a-random-uuid` with a new random UUID.
5. Publish the workflow. A workflow that is only saved does not answer on its production URL.

### 4. Connect Claude Code

1. Copy `.mcp.json.example` to `.mcp.json` and put in the production URL of the MCP Server Trigger. `.mcp.json` is gitignored.
2. Copy `.env.example` to `.env` and set `N8N_MCP_TOKEN` to the same token as in the n8n credential. `.env` is gitignored.
3. Start Claude Code in this folder, run `/mcp` and approve the server `nordlicht-brain` if asked.
4. Ask: *"How many vacation days do I get, and how do I request them?"*

When Claude Code connects, it runs `scripts/mcp-auth-header.mjs`. The script reads the token from `.env` and returns the `Authorization` header, so the token is never written into a config file.

If `/mcp` shows an error, open the production URL in a browser. A 404 with "webhook is not registered" means the serve workflow is not published.

### 5. Chat workflow

1. Import [workflows/chat.json](workflows/chat.json).
2. In **Anthropic Chat Model**, select your Anthropic credential.
3. In **MCP Client**, set the endpoint to the production URL of the MCP Server Trigger, keep the transport "HTTP Streamable", and select the same Bearer Auth credential as in the serve workflow.
4. Save the workflow and click **Open chat** to ask a question.

If you make the chat public, turn on Basic Auth in the Chat Trigger. Every message costs API credits.

## How this repo is set up for AI agents

Most of this project was built together with an AI coding agent (Claude Code). The repository is set up so that any agent, and any person, gets the same context and follows the same rules.

- **One source of context.** [AGENTS.md](AGENTS.md) holds the project brief, the scope, the non-goals, the working agreement and a dated log of decisions. Each decision says what changed and why. `CLAUDE.md` is a single line, `@AGENTS.md`, so Claude Code and other tools read the same file.
- **Clear division of work.** The agent cannot click in the n8n editor, so the human builds the workflows and exports them. The agent writes the system prompt, the docs and the seed notes, and reviews every exported workflow. The agent proposes the review rules, and the human accepts or rejects each one.
- **Small, reviewed steps.** Plan first, one step at a time, a commit after each working step, and the human reads every diff.
- **Secrets stay out of reach.** The MCP token lives only in `.env`. Agents may not read `.env` and may not run the header script, because it prints the token. Before an exported workflow is committed, credential references and webhook IDs are removed, and the live MCP path and URL are replaced with placeholders.
- **A local guard.** A Claude Code hook checks every tool call. Work inside the repository runs. Leaving it, pushing and network commands ask the human first. Reading `.env` or credential files is denied. The guard comes from a personal template and is kept out of this public repo on purpose.
- **Tests as context.** The seed notes state their expected result, so the agent can check its own prompt changes against them. [seed/test-results.md](seed/test-results.md) records every run, including the ones that only partly passed.

## Limits

- **Keyword search, not semantic search.** There is no vector database, by design. A search matches keywords at the start of words in title, summary and tags.
- **One shared token.** Everyone who connects uses the same bearer token. In a real setup, OAuth would let each person sign in, and access could be revoked per person.
- **The AI checks are judgement.** In one test, a summary still mentioned a general health detail ("after surgery"). The entry was `restricted` and in review, so no agent received it. Details in [seed/test-results.md](seed/test-results.md).
- **Chat memory stays in the n8n instance.** Simple Memory keeps the last five exchanges per chat session in memory. With several n8n workers, it would need an external store such as Redis or Postgres.
- **Not production-hardened.** No monitoring, no retries and no reviewer interface. Reviewers edit the Data Table directly.

---

Built by [Sebastian Baier](https://github.com/sebastian-baier) as a portfolio project about internal context engineering.
