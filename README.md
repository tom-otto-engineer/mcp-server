# MCP Shelf MCP server

Ask your assistant to find, compare and set up MCP servers. This is the hosted MCP server for [MCP Shelf](https://mcpshelf.co), a hand-picked list of MCP servers whose install steps are checked against each project's README.

- **Endpoint:** `https://mcpshelf.co/mcp` (Streamable HTTP)
- **Sign-in:** none. No API key, no account.
- **Registry name:** `co.mcpshelf/mcpshelf` in the [official MCP Registry](https://registry.modelcontextprotocol.io)
- **Health and tool scores:** [Glama connector page](https://glama.ai/mcp/connectors/co.mcpshelf/mcpshelf)

The server is hosted; this repository holds its registry file (`server.json`), setup for each app and a small script that checks the endpoint answers.

## Setup

**Claude Code**

```bash
claude mcp add --transport http mcpshelf https://mcpshelf.co/mcp
```

**Cursor** (`~/.cursor/mcp.json` or `.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "mcpshelf": { "url": "https://mcpshelf.co/mcp" }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "mcpshelf": { "type": "http", "url": "https://mcpshelf.co/mcp" }
  }
}
```

**Codex**

```bash
codex mcp add mcpshelf --url https://mcpshelf.co/mcp
```

**Claude Desktop and Claude.ai:** Customize → Connectors → Add custom connector, then paste `https://mcpshelf.co/mcp`.

**ChatGPT:** add `https://mcpshelf.co/mcp` as a custom connector with no authentication.

**Apps that only run local commands:**

```json
{
  "mcpServers": {
    "mcpshelf": { "command": "npx", "args": ["-y", "mcp-remote", "https://mcpshelf.co/mcp"] }
  }
}
```

More detail for each app: [mcpshelf.co/developers](https://mcpshelf.co/developers).

## Try asking

- "Find me a Postgres MCP server and give me the Cursor config."
- "Compare the GitHub and GitLab MCP servers."
- "Which tools in the Playwright server can change things on my machine?"
- "Is there something like Context7 that runs locally?"

## Tools

| Tool | What it does |
| --- | --- |
| `search_shelf` | Finds servers by what they do and/or category |
| `get_server` | The full entry for one server: needs, tools, checked config, install check, stars, last commit |
| `get_install_config` | The config for one server in a given app's format, with where to put it |
| `compare_servers` | Two to four servers side by side |
| `find_alternatives` | Other servers that do the same job |
| `check_status` | The latest install check and reliability score for one server |
| `check_server_tools` | Which of a server's tools only read, which change data and which run code |
| `list_categories` | The categories and the servers on each |
| `get_setup_guide` | Step-by-step guides for adding servers to an app |
| `check_listing` | For makers: is a server listed, and where |
| `submit_listing` | Suggests a server for review, after the person confirms the draft |
| `get_submission_status` | Where a suggestion stands |
| `join_newsletter` | Signs the person up to the weekly newsletter, only with their consent |
| `buy_promotion` | Returns a pay link for a paid option; charges nothing by itself |

Every tool only reads, except `submit_listing` (sends a suggestion once confirmed), `join_newsletter` (asks for consent first) and `buy_promotion` (returns a link, never pays).

## Check the endpoint

```bash
node check.mjs
```

It sends `initialize` and `tools/list` and prints the server version and each tool. Node.js 18 or newer, no packages.

## Related

- [mcp-config-tools](https://github.com/tom-otto-engineer/mcp-config-tools): check or convert an MCP config from the terminal.

## License

MIT for the files in this repository.
