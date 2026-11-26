Problem: Self-published authors and small presses have no machine-readable way to let AI assistants answer questions about their own book catalog (titles, series order, blurbs, keywords, formats). Example: Dylan Asdale, an Indiana nurse turned AI author, published "The Massive AI Manual" via KDP; when a reader or reseller asks an AI assistant "what's the reading order of Dylan Asdale's books?" or "which keywords does The Massive AI Manual target?", the assistant cannot answer because no structured catalog is exposed to it.

Who: Independent authors, small presses, and author-entrepreneurs (e.g., Dylan Asdale / Asdale Dynamics, LLC) who publish books on KDP and other platforms and want AI assistants to surface accurate catalog info for marketing, reselling (eBay/Amazon), and reader Q&A.

Today: They keep book info in scattered notes, spreadsheets, or retail pages and manually copy-paste blurbs and keywords into AI chats; it's error-prone, goes stale, and exposes nothing structured to assistants.

Alternatives: (1) Generic catalog/Notion databases — lack MCP stdio exposure and book-specific fields (series order, KDP keywords, blurbs); (2) Reader-facing catalog apps (Goodreads, StoryGraph) — closed, not local-first, no MCP server for an author's own catalog, no local JSON storage.

Why this wins: A tiny local-first MCP server over stdio with local JSON storage gives AI assistants read-only catalog tools (list books, series order, blurbs, keywords) with no API keys, no cloud, and tested tool schemas — small enough to ship and trust.

VERDICT: BUILD
