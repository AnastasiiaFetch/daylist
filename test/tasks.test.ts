import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  searchTasks,
  clearCompleted,
  filterTasks,
  toggleTask,
} from '../src/tasks.ts';

const first = { id: '1', title: 'Read', completed: false, due: '' };
const second = { id: '2', title: 'Read', completed: true, due: '2026-10-01' };
const tasks = [first, second];

test('toggles just the selected task, even when titles match', () => {
  const updated = toggleTask(tasks, first.id);
  assert.deepEqual(updated, [{ ...first, completed: true }, second]);
  assert.deepEqual(toggleTask(updated, first.id), tasks);
  assert.equal(first.completed, false);
});

test('clearing completed tasks preserves active tasks', () => {
  assert.deepEqual(clearCompleted(tasks), [first]);
  assert.deepEqual(clearCompleted([]), []);
});

test('filters tasks while preserving the source list', () => {
  assert.deepEqual(filterTasks(tasks, 'active'), [first]);
  assert.deepEqual(filterTasks(tasks, 'completed'), [second]);
  assert.deepEqual(filterTasks(tasks, 'all'), [first, second]);
});

test('finds titles by partial text', () => {
  assert.deepEqual(searchTasks(tasks, 'rea'), tasks);
  assert.deepEqual(searchTasks(tasks, 'tea'), []);
});
