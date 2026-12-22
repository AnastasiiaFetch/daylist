import assert from 'node:assert/strict';
import { test } from 'node:test';

import { searchProducts } from '../src/search.ts';
import { lamp, lantern } from './products.ts';

test('searches names with mixed case and extra spaces', () => {
  assert.deepEqual(searchProducts([lamp, lantern], '  LaNtErN  '), [lantern]);
});

test('finds products by tag', () => {
  assert.deepEqual(searchProducts([lamp, lantern], 'indoor'), [lamp]);
});
