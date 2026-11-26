'use strict';

const { test } = require('node:test');
const assert = require('node:assert');
const {
  listBooks,
  getBook,
  listSeries,
  searchBooks,
  getBlurb,
  getKeywords,
} = require('../src/catalog');
const { validateToolInput, listTools, TOOL_SCHEMAS } = require('../src/schema');

test('listBooks returns all catalog books', () => {
  const books = listBooks();
  assert.ok(Array.isArray(books));
  assert.ok(books.length >= 1);
  assert.ok(books.some((b) => b.id === 'the-massive-ai-manual'));
});

test('getBook returns a book by id', () => {
  const book = getBook('the-massive-ai-manual');
  assert.strictEqual(book.title, 'The Massive AI Manual');
  assert.strictEqual(book.author, 'Dylan Asdale');
});

test('getBook throws for unknown id', () => {
  assert.throws(() => getBook('does-not-exist'), /Book not found/);
});

test('listSeries groups books by series in order', () => {
  const series = listSeries();
  assert.ok(Array.isArray(series));
  const aiLike = series.find((s) => s.name === 'AI Like a Friend');
  assert.ok(aiLike);
  assert.ok(aiLike.books.length >= 2);
  const orders = aiLike.books.map((b) => b.series_order);
  assert.ok(orders.every((o, i) => i === 0 || o >= orders[i - 1]));
});

test('searchBooks filters by keyword', () => {
  const results = searchBooks('AI');
  assert.ok(results.length >= 1);
  assert.ok(results.some((b) => b.title.includes('AI')));
});

test('searchBooks returns empty for no match', () => {
  const results = searchBooks('zzznothingzzz');
  assert.deepStrictEqual(results, []);
});

test('getBlurb returns a book blurb', () => {
  const blurb = getBlurb('the-massive-ai-manual');
  assert.strictEqual(typeof blurb, 'string');
  assert.ok(blurb.length > 0);
});

test('getKeywords returns a book keywords', () => {
  const keywords = getKeywords('the-massive-ai-manual');
  assert.ok(Array.isArray(keywords));
  assert.ok(keywords.length >= 1);
});

test('getBlurb/getKeywords throw for unknown id', () => {
  assert.throws(() => getBlurb('missing'), /Book not found/);
  assert.throws(() => getKeywords('missing'), /Book not found/);
});

test('listTools returns all six tools', () => {
  const tools = listTools();
  const names = tools.map((t) => t.name);
  assert.deepStrictEqual(names.sort(), [
    'get_blurb',
    'get_book',
    'get_keywords',
    'list_books',
    'list_series',
    'search_books',
  ]);
  for (const tool of tools) {
    assert.ok(TOOL_SCHEMAS[tool.name]);
  }
});

test('validateToolInput accepts valid params', () => {
  assert.strictEqual(validateToolInput('get_book', { id: 'abc' }), true);
  assert.strictEqual(validateToolInput('search_books', { query: 'AI' }), true);
  assert.strictEqual(validateToolInput('list_books', {}), true);
});

test('validateToolInput rejects missing required field', () => {
  assert.throws(() => validateToolInput('get_book', {}), /Missing required field/);
  assert.throws(() => validateToolInput('search_books', {}), /Missing required field/);
});

test('validateToolInput rejects unknown tool', () => {
  assert.throws(() => validateToolInput('no_such_tool', {}), /Unknown tool/);
});

test('validateToolInput rejects unknown fields', () => {
  assert.throws(() => validateToolInput('get_book', { id: 'a', extra: 1 }), /Unknown field/);
});
