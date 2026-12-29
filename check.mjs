// Talks to the hosted MCP Shelf server with plain MCP messages and prints
// what it answers: server info, then every tool with its first sentence.
//   node check.mjs [endpoint]     (default https://mcpshelf.co/mcp)
// Exits 1 if initialize or tools/list fails. Needs Node.js 18+, no packages.

const endpoint = process.argv[2] ?? 'https://mcpshelf.co/mcp';

async function rpc(id, method, params) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, ...(params ? { params } : {}) }),
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  // Streamable HTTP may answer as JSON or as one server-sent event.
  const body = text.startsWith('{') ? text : (text.split('\n').find((line) => line.startsWith('data:')) ?? '').slice(5);
  if (!res.ok) throw new Error(`${method} answered HTTP ${res.status}`);
  const json = JSON.parse(body);
  if (json.error) throw new Error(`${method}: ${json.error.message}`);
  return json.result;
}

try {
  const init = await rpc(1, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'mcpshelf-check', version: '1.0.0' } });
  console.log(`${init.serverInfo.name} ${init.serverInfo.version ?? ''} (protocol ${init.protocolVersion})`);
  const { tools } = await rpc(2, 'tools/list');
  console.log(`${tools.length} tools:`);
  for (const tool of tools) console.log(`- ${tool.name}: ${String(tool.description ?? '').split(/(?<=[a-z)]\.)\s(?=[A-Z])/)[0]}`);
} catch (error) {
  console.error(`Check failed: ${error.message}`);
  process.exit(1);
}
