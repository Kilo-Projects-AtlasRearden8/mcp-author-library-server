#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const { listTools, validateToolInput } = require('./schema');
const {
  listBooks,
  getBook,
  listSeries,
  searchBooks,
  getBlurb,
  getKeywords,
} = require('./catalog');

const SERVER_NAME = 'mcp-author-library-server';
const SERVER_VERSION = '1.0.0';
const PROTOCOL_VERSION = '2024-11-05';

const HANDLERS = {
  list_books: () => ({ books: listBooks() }),
  get_book: ({ id }) => ({ book: getBook(id) }),
  list_series: () => ({ series: listSeries() }),
  search_books: ({ query }) => ({ books: searchBooks(query) }),
  get_blurb: ({ id }) => ({ blurb: getBlurb(id) }),
  get_keywords: ({ id }) => ({ keywords: getKeywords(id) }),
};

function writeMessage(message) {
  const payload = JSON.stringify(message);
  process.stdout.write(payload + '\n');
}

function sendResult(id, result) {
  writeMessage({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message, data) {
  writeMessage({ jsonrpc: '2.0', id, error: { code, message, data } });
}

function handleRequest(message) {
  if (!message || typeof message !== 'object') return;
  if (message.jsonrpc !== '2.0') return;

  const { id, method, params } = message;
  const isNotification = id === undefined;

  try {
    if (method === 'initialize') {
      const result = {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
      };
      if (!isNotification) sendResult(id, result);
      return;
    }

    if (method === 'initialized') {
      return;
    }

    if (method === 'tools/list') {
      const result = { tools: listTools() };
      if (!isNotification) sendResult(id, result);
      return;
    }

    if (method === 'tools/call') {
      const name = params && params.name;
      const args = params && params.arguments;
      if (!name || typeof name !== 'string') {
        throw new Error('Missing tool name');
      }
      validateToolInput(name, args || {});
      const handler = HANDLERS[name];
      if (!handler) {
        throw new Error(`Unknown tool: ${name}`);
      }
      const result = handler(args || {});
      if (!isNotification) sendResult(id, { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] });
      return;
    }

    if (!isNotification) {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    if (!isNotification) {
      sendError(id, -32603, err.message || 'Internal error');
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const message = JSON.parse(trimmed);
    handleRequest(message);
  } catch (err) {
    writeMessage({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
  }
});

process.stdin.on('end', () => {
  rl.close();
  process.exit(0);
});
