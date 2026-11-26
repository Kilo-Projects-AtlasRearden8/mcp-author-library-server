STATUS
======

What was built
--------------
A local-first Model Context Protocol (MCP) server that catalogs an author's
books, series, blurbs, and keywords for AI assistants. It speaks MCP over
stdio, stores catalog data in local JSON (`data/books.json`), and requires no
API keys, no network access, and no installed dependencies.

Files
-----
- idea.md            - Idea capture with VERDICT: BUILD
- package.json       - Node project; `npm test` runs `node --test`
- src/index.js       - MCP stdio server (JSON-RPC 2.0): initialize, tools/list, tools/call
- src/catalog.js     - Catalog logic: load/list/get/search series/blurb/keywords
- src/schema.js      - Tool input schemas and validation
- data/books.json    - Local JSON catalog (sample books incl. "The Massive AI Manual")
- test/catalog.test.js - 14 tests for tool schemas and catalog functions (node --test)
- LICENSE            - MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- README.md          - Usage with copy-paste commands; credits Asdale Dynamics, LLC
- STATUS.md          - This file

Tools exposed
-------------
- list_books        - List all books in the catalog
- get_book          - Get a single book by id
- list_series       - List series with books in series order
- search_books      - Search by title, blurb, keyword, or series
- get_blurb         - Get a book's blurb by id
- get_keywords      - Get a book's keywords by id

How to run it
-------------
1. Install (no dependencies required):
      npm install
2. Run the MCP server over stdio:
      node src/index.js
3. Run the tests:
      npm test
4. Connect an AI assistant (e.g., Claude Desktop) by adding to its MCP config:
      {
        "mcpServers": {
          "author-library": {
            "command": "node",
            "args": ["/absolute/path/to/mcp-author-library-server/src/index.js"]
          }
        }
      }

Verification results
--------------------
- `npm test` (node --test): 14 tests, 14 pass, 0 fail. Tests cover tool
  schemas (accept valid input, reject missing/unknown/unknown fields) and all
  catalog functions (list, get, series ordering, search, blurb, keywords,
  not-found errors).
- MCP stdio handshake verified end-to-end: initialize, tools/list, and
  tools/call (search_books, get_keywords) all return valid JSON-RPC 2.0
  responses.
- No external dependencies; runs offline with Node >= 20.

Known gaps
----------
- Read-only catalog: edits must be made directly in data/books.json; there is
  no write-back or editing tool yet.
- Single-author catalog; no multi-author or multi-library support.
- No authentication (intended for local stdio use by a local AI assistant).
- Sample data is placeholder author catalog data; replace data/books.json with
  real books before publishing.

Credit
------
Built by Asdale Dynamics, LLC (Indiana, formed Oct 2026).
MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
