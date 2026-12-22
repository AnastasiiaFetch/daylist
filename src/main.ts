import { readTasks, saveTasks } from './storage.ts';
import {
  searchTasks,
  clearCompleted,
  filterTasks,
  toggleTask,
  type Filter,
  type Task,
} from './tasks.ts';

const search = document.querySelector<HTMLInputElement>('#search')!;
const form = document.querySelector<HTMLFormElement>('#new-task')!;
const title = document.querySelector<HTMLInputElement>('#title-input')!;
const due = document.querySelector<HTMLInputElement>('#due')!;
const list = document.querySelector<HTMLUListElement>('#tasks')!;
const template = document.querySelector<HTMLTemplateElement>('#task-row')!;
const clear = document.querySelector<HTMLButtonElement>('#clear')!;
const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const progress = document.querySelector<HTMLProgressElement>('#progress')!;
const today = document.querySelector<HTMLTimeElement>('#today')!;
const dateFormat = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

let tasks = readTasks();
let filter: Filter = 'all';

const createRow = (task: Task, index: number) => {
  const row = template.content.cloneNode(true) as DocumentFragment;
  const checkbox = row.querySelector('input')!;
  const remove = row.querySelector('button')!;
  const time = row.querySelector('time')!;

  row.querySelector('span')!.textContent = task.title;
  checkbox.checked = task.completed;
  remove.setAttribute('aria-label', 'Delete ' + task.title);
  if (task.due) {
    time.dateTime = task.due;
    time.textContent = dateFormat.format(new Date(task.due));
  } else {
    time.remove();
  }

  checkbox.addEventListener('change', () =>
    update(toggleTask(tasks, task.id), index),
  );
  remove.addEventListener('click', () =>
    update(
      tasks.filter(({ id }) => id !== task.id),
      index,
    ),
  );

  return row;
};

const render = () => {
  const visible = searchTasks(filterTasks(tasks, filter), search.value);
  const completed = tasks.filter((task) => task.completed).length;

  list.replaceChildren(...visible.map(createRow));
  document.querySelector<HTMLElement>('#empty')!.hidden = visible.length > 0;
  document.querySelector('#count')!.textContent =
    completed + ' of ' + tasks.length + ' done';
  progress.max = tasks.length || 1;
  progress.value = completed;
  clear.disabled = completed === 0;

  for (const button of filters) {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.filter === filter),
    );
  }
};

const update = (next: Task[], focusIndex?: number) => {
  tasks = next;
  document.querySelector('#storage')!.textContent = saveTasks(tasks)
    ? 'Saved on this device'
    : 'Storage unavailable. Changes will be lost on refresh.';
  render();

  if (focusIndex !== undefined) {
    const boxes = list.querySelectorAll('input');
    (boxes[Math.min(focusIndex, boxes.length - 1)] ?? title).focus();
  }
};

search.addEventListener('input', render);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = title.value.trim();
  if (!text) return;

  if (filter === 'completed') filter = 'all';
  update([
    { id: crypto.randomUUID(), title: text, completed: false, due: due.value },
    ...tasks,
  ]);
  form.reset();
  title.focus();
});

clear.addEventListener('click', () => update(clearCompleted(tasks), 0));
for (const button of filters) {
  button.addEventListener('click', () => {
    const value = button.dataset.filter;
    if (value === 'all' || value === 'active' || value === 'completed') {
      filter = value;
      render();
    }
  });
}

today.textContent = new Intl.DateTimeFormat('en', { dateStyle: 'full' }).format(
  new Date(),
);
render();
