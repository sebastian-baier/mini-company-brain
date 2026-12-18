# Learnings

What was hard in this project, and what I would do differently next time.

## Rules for an AI agent need concrete examples

"Never guess" still produced the owner `"unspecified"`. Only naming the placeholders I did not want ("unknown", "unspecified", "n/a", "TBD") fixed it. "Leave out health details" removed "knee surgery" from a summary but kept "after surgery". An abstract rule gets applied to the obvious case and not much further.

Next time I write every rule with one or two concrete examples. I invent them so they do not appear in the test notes, which keeps the tests honest: they measure the rule, not a memorised answer. And I re-run all seed notes after every prompt change, because a fix for one note can break another.

## Find out where unwanted text comes from before adding rules

The chat agent kept commenting on a search result it had discarded ("This result isn't related to salary bands"), even after a rule with a concrete example. The n8n logs showed why: the comment was written between two tool calls, and the AI Agent node puts that text in front of the final answer. A rule for the final answer could not reach it. A rule about when to write text could: "Call tools without writing any text first."

Next time I read the logs of one bad run before I change the prompt.

## Test the questions whose right answer is "nothing"

The search had a bug: it matched keywords as substrings, so "lease" found the entry about the release process. No earlier test showed it, because every test question had a right entry that ranked first. It only appeared with a question whose correct answer is "nothing". The chat agent caught the wrong hit, because its prompt makes it check that an entry really answers the question. Two layers, the code and the agent's check, covered for each other.

Next time I write a "nothing" question for every rule from the start: restricted, in review, and simply not there.

## When a connection fails, test the endpoint before trusting the error

Claude Code could not connect to the MCP server. It opened a browser sign-in, which failed with `invalid_target`, so it looked like a token problem. The real cause was a plain 404 on the production URL. Claude Code had found n8n's own OAuth endpoint on the same host and tried that instead. Opening the URL in a browser showed the 404 in seconds.

Next time I call the endpoint directly first, then read the client's error message.

## Keep the token away from the agent

The coding agent works in the same folder as the MCP config, so a token in a config file is a token the agent can read. Here the bearer token stays in `.env`, which the agent is not allowed to read. A `headersHelper` script turns it into the `Authorization` header each time Claude Code connects. The live URL sits in a gitignored `.mcp.json`, because `${VAR}` in `.mcp.json` is filled from the environment Claude Code starts with, not from the `env` block of its settings.

What I would change for real use: one shared token cannot be revoked per person. With OAuth, each person signs in, and access ends when they leave.

## Data Tables are storage, not search

The Data Table filter compares whole values (equals, greater than, is empty), but it cannot search inside text. So the Data Table node only applies the access rule, and the keyword search runs in a Code node over the rows that are left. That is fine for a few dozen entries. For thousands I would add a search index or a vector store and keep the access filter in front of it, so that search can never return what the filter removed.
