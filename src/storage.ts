import type { Task } from './tasks.ts';

const KEY = 'daylist.tasks.v1';

const sampleTasks = (): Task[] => [
  {
    id: 'sketch',
    title: 'Sketch ideas for the reading nook',
    completed: false,
    due: '',
  },
  { id: 'coffee', title: 'Pick up coffee beans', completed: false, due: '' },
  { id: 'library', title: 'Return library books', completed: true, due: '' },
];

const isTask = (value: object): value is Task =>
  value !== null &&
  typeof value === 'object' &&
  'id' in value &&
  typeof value.id === 'string' &&
  'title' in value &&
  typeof value.title === 'string' &&
  'completed' in value &&
  typeof value.completed === 'boolean' &&
  'due' in value &&
  typeof value.due === 'string' &&
  (!value.due || Number.isFinite(Date.parse(value.due)));

export const readTasks = (): Task[] => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === null) return sampleTasks();

    const tasks: object = JSON.parse(saved);
    return Array.isArray(tasks) && tasks.every(isTask) ? tasks : [];
  } catch {
    return [];
  }
};

export const saveTasks = (tasks: Task[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
};
