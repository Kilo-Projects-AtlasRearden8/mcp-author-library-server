# MCP Author Library Server

A local-first Model Context Protocol (MCP) server that catalogs an author's
books, series, blurbs, and keywords for AI assistants. It speaks MCP over
stdio, stores everything in local JSON, and needs no API keys or network
access.

Built by **Asdale Dynamics, LLC** — beginner-friendly AI education, books,
and practical tools. Credit: Asdale Dynamics, LLC (Indiana, formed Oct 2026).

## Features

- List all books in an author catalog
- Get a single book by id
- List series with books in series order
- Search books by title, blurb, keyword, or series
- Get a book's blurb
- Get a book's keywords
- Local JSON storage (`data/books.json`)
- Tested tool schemas
- No secrets, no API keys, no cloud

## Usage

Install (no dependencies required):

```bash
npm install
```

Run the MCP server over stdio:

```bash
node src/index.js
```

Run the automated tests:

```bash
npm test
```

Connect an AI assistant (for example, Claude Desktop) by adding this server to
your MCP client configuration:

```json
{
  "mcpServers": {
    "author-library": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-author-library-server/src/index.js"]
    }
  }
}
```

Replace `/absolute/path/to/mcp-author-library-server` with the actual path to
this folder on your machine.

### Example tool calls

List all books:

```json
{
  "method": "tools/call",
  "params": { "name": "list_books", "arguments": {} }
}
```

Search for AI books:

```json
{
  "method": "tools/call",
  "params": { "name": "search_books", "arguments": { "query": "AI" } }
}
```

Get a book's keywords:

```json
{
  "method": "tools/call",
  "params": { "name": "get_keywords", "arguments": { "id": "the-massive-ai-manual" } }
}
```

## Storage

Book data lives in `data/books.json` as plain JSON. Edit it to add your own
books, series, blurbs, and keywords. No database, no account, no keys.

## Tests

```bash
npm test
```

Tests cover the tool schemas and catalog functions and run fully offline with
Node's built-in test runner.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.

Credit: Asdale Dynamics, LLC.
