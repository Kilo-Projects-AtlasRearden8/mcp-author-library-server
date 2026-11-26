'use strict';

const TOOL_SCHEMAS = {
  list_books: {
    type: 'object',
    properties: {},
    additionalProperties: false,
  },
  get_book: {
    type: 'object',
    properties: {
      id: { type: 'string' },
    },
    required: ['id'],
    additionalProperties: false,
  },
  list_series: {
    type: 'object',
    properties: {},
    additionalProperties: false,
  },
  search_books: {
    type: 'object',
    properties: {
      query: { type: 'string' },
    },
    required: ['query'],
    additionalProperties: false,
  },
  get_blurb: {
    type: 'object',
    properties: {
      id: { type: 'string' },
    },
    required: ['id'],
    additionalProperties: false,
  },
  get_keywords: {
    type: 'object',
    properties: {
      id: { type: 'string' },
    },
    required: ['id'],
    additionalProperties: false,
  },
};

function validateToolInput(name, params) {
  const schema = TOOL_SCHEMAS[name];
  if (!schema) {
    throw new Error(`Unknown tool: ${name}`);
  }
  const errors = [];

  if (schema.required) {
    for (const field of schema.required) {
      if (!(field in params)) {
        errors.push(`Missing required field: ${field}`);
      }
    }
  }

  if (schema.properties) {
    for (const [key, value] of Object.entries(params)) {
      const prop = schema.properties[key];
      if (!prop) {
        if (schema.additionalProperties === false) {
          errors.push(`Unknown field: ${key}`);
        }
        continue;
      }
      if (prop.type === 'string' && typeof value !== 'string') {
        errors.push(`Field "${key}" must be a string`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(errors.join('; '));
  }

  return true;
}

function listTools() {
  return [
    {
      name: 'list_books',
      description: 'List all books in the author catalog.',
      inputSchema: TOOL_SCHEMAS.list_books,
    },
    {
      name: 'get_book',
      description: 'Get a single book by its id.',
      inputSchema: TOOL_SCHEMAS.get_book,
    },
    {
      name: 'list_series',
      description: 'List all book series with books in series order.',
      inputSchema: TOOL_SCHEMAS.list_series,
    },
    {
      name: 'search_books',
      description: 'Search books by title, blurb, keyword, or series.',
      inputSchema: TOOL_SCHEMAS.search_books,
    },
    {
      name: 'get_blurb',
      description: 'Get the blurb for a book by its id.',
      inputSchema: TOOL_SCHEMAS.get_blurb,
    },
    {
      name: 'get_keywords',
      description: 'Get the keywords for a book by its id.',
      inputSchema: TOOL_SCHEMAS.get_keywords,
    },
  ];
}

module.exports = {
  TOOL_SCHEMAS,
  validateToolInput,
  listTools,
};
