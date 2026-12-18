// Prints the Authorization header for the nordlicht-brain MCP server.
// Claude Code runs this as `headersHelper` (see .mcp.json) each time it connects.
// The token is read from the gitignored .env file, so it is never committed
// and never part of Claude Code's environment.
import { readFileSync } from 'node:fs';

const envFile = readFileSync(new URL('../.env', import.meta.url), 'utf8').replace(/^\uFEFF/, '');
const match = envFile.match(/^N8N_MCP_TOKEN=(.*)$/m);
const token = match?.[1].trim().replace(/^["']|["']$/g, '');

if (!token) {
  console.error('N8N_MCP_TOKEN is missing in .env');
  process.exit(1);
}

process.stdout.write(JSON.stringify({ Authorization: `Bearer ${token}` }));
