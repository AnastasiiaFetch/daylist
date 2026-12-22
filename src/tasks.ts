export type Task = {
  id: string;
  title: string;
  completed: boolean;
  due: string;
};

export type Filter = 'all' | 'active' | 'completed';

export const toggleTask = (tasks: readonly Task[], id: string) =>
  tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );

export const clearCompleted = (tasks: readonly Task[]) =>
  tasks.filter((task) => !task.completed);

export const filterTasks = (tasks: readonly Task[], filter: Filter) => {
  if (filter === 'all') return tasks;

  return tasks.filter((task) => task.completed === (filter === 'completed'));
};

// Match task titles regardless of capitalization.
export const searchTasks = (tasks: readonly Task[], query: string) =>
  tasks.filter((task) => task.title.toLowerCase().includes(query));
