import assert from 'node:assert/strict';
import { test } from 'node:test';

import { inStock } from '../src/catalog.ts';
import { lamp, lantern } from './products.ts';

test('excludes sold-out products', () => {
  const soldOut = { ...lamp, stock: 0 };
  assert.deepEqual(inStock([lantern, soldOut]), [lantern]);
});

test('keeps a product available until the last unit is sold', () => {
  assert.deepEqual(inStock([lamp]), [lamp]);
});
