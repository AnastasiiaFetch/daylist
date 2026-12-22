import assert from 'node:assert/strict';
import { test } from 'node:test';

import { subtotalCents } from '../src/cart.ts';
import { lamp, lantern } from './products.ts';

test('an empty cart costs zero', () => {
  assert.equal(subtotalCents([]), 0);
});

test('includes every unit in a mixed cart', () => {
  const lines = [
    { product: lamp, quantity: 1 },
    { product: lantern, quantity: 2 },
  ];

  assert.equal(subtotalCents(lines), 6000);
});
