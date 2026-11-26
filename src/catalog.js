'use strict';

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const BOOKS_FILE = path.join(DATA_DIR, 'books.json');

function loadBooks() {
  try {
    const raw = fs.readFileSync(BOOKS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

const books = loadBooks();

function listBooks() {
  return books;
}

function getBook(id) {
  const book = books.find((b) => b.id === id);
  if (!book) {
    throw new Error(`Book not found: ${id}`);
  }
  return book;
}

function listSeries() {
  const seriesMap = new Map();
  for (const book of books) {
    if (!book.series) continue;
    if (!seriesMap.has(book.series)) seriesMap.set(book.series, []);
    seriesMap.get(book.series).push(book);
  }
  const series = [];
  for (const [name, items] of seriesMap.entries()) {
    items.sort((a, b) => {
      const aOrder = Number(a.series_order) || 0;
      const bOrder = Number(b.series_order) || 0;
      return aOrder - bOrder;
    });
    series.push({ name, books: items });
  }
  series.sort((a, b) => a.name.localeCompare(b.name));
  return series;
}

function searchBooks(query) {
  const q = String(query).toLowerCase();
  return books.filter((b) =>
    String(b.title).toLowerCase().includes(q) ||
    String(b.blurb).toLowerCase().includes(q) ||
    (b.keywords || []).some((k) => String(k).toLowerCase().includes(q)) ||
    String(b.series || '').toLowerCase().includes(q) ||
    String(b.author).toLowerCase().includes(q)
  );
}

function getBlurb(id) {
  const book = getBook(id);
  return book.blurb || '';
}

function getKeywords(id) {
  const book = getBook(id);
  return book.keywords || [];
}

module.exports = {
  listBooks,
  getBook,
  listSeries,
  searchBooks,
  getBlurb,
  getKeywords,
  books,
};
