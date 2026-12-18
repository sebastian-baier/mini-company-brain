# Learnings

What was hard in this project, and what I would do differently next time.

## Rules for an AI agent need concrete examples

"Never guess" still produced the owner `"unspecified"`. Only naming the placeholders I did not want ("unknown", "unspecified", "n/a", "TBD") fixed it. "Leave out health details" removed "knee surgery" from a summary but kept "after surgery". An abstract rule gets applied to the obvious case and not much further.

Next time I write every rule with one or two concrete examples. I invent them so they do not appear in the test notes, which keeps the tests honest: they measure the rule, not a memorised answer. And I re-run all seed notes after every prompt change, because a fix for one note can break another.

## When a connection fails, test the endpoint before trusting the error

Claude Code could not connect to the MCP server. It opened a browser sign-in, which failed with `invalid_target`, so it looked like a token problem. The real cause was a plain 404 on the production URL. Claude Code had found n8n's own OAuth endpoint on the same host and tried that instead. Opening the URL in a browser showed the 404 in seconds.

Next time I call the endpoint directly first, then read the client's error message.

## Keep the token away from the agent

The coding agent works in the same folder as the MCP config, so a token in a config file is a token the agent can read. Here the bearer token stays in `.env`, which the agent is not allowed to read. A `headersHelper` script turns it into the `Authorization` header each time Claude Code connects. The live URL sits in a gitignored `.mcp.json`, because `${VAR}` in `.mcp.json` is filled from the environment Claude Code starts with, not from the `env` block of its settings.

What I would change for real use: one shared token cannot be revoked per person. With OAuth, each person signs in, and access ends when they leave.

## Data Tables are storage, not search

The Data Table filter compares whole values (equals, greater than, is empty), but it cannot search inside text. So the Data Table node only applies the access rule, and the keyword search runs in a Code node over the rows that are left. That is fine for a few dozen entries. For thousands I would add a search index or a vector store and keep the access filter in front of it, so that search can never return what the filter removed.
