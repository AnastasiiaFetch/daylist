import assert from 'node:assert/strict';
import { test } from 'node:test';

import { sortByPrice } from '../src/sort.ts';
import { lamp, lantern } from './products.ts';

test('places the cheaper lamp before the lantern', () => {
  assert.deepEqual(sortByPrice([lantern, lamp]), [lamp, lantern]);
});

test('handles an empty catalog', () => {
  assert.deepEqual(sortByPrice([]), []);
});
