# Daylist

A small to-do app built with TypeScript, HTML and CSS. Add tasks with optional due dates, filter the list, mark items as done and clear completed tasks. Daylist saves changes in your browser's local storage.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for the task logic and `npm run build` to check the TypeScript code and build the app.

## Try it with Pipeline Studio

| Branch | Exercise |
| --- | --- |
| `main` | Start a new feature from a passing baseline. |
| `review/task-search` | Review the search behavior across different filters. |
| `review/due-date-sort` | Review how the list orders tasks with and without dates. |
| `fix/toggle-task` | Reproduce a checkbox regression. |
| `fix/clear-completed` | Reproduce a bulk removal regression. |

The two fix branches each have one intentionally failing test. See the [open issues](https://github.com/AnastasiiaFetch/daylist/issues) for examples. Keep the exercises intact by proposing changes on a separate branch.
