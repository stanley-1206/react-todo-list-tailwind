# React To-Do List (Tailwind CSS)

**[Live demo →](https://react-todo-list-tailwind.vercel.app/)**

![React To-Do List screenshot](docs/screenshot.jpg)

A responsive to-do list built with **React 19**, **Vite 8**, and **Tailwind CSS 4**. Tasks are saved in the browser with `localStorage`, so they survive a page reload.

## Features

- Add tasks with the button or by pressing Enter
- Mark tasks complete or active
- Edit tasks inline; press Enter to save, Escape to cancel
- Delete tasks
- Filter by All / Active / Completed
- Live counters for total, active, and completed tasks
- Empty-state message adapts to the selected filter
- Tasks persist across reloads with `localStorage`
- Responsive layout down to small phone widths
- Keyboard-accessible controls with visible focus rings

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 19 | UI, function components and hooks |
| Vite 8 | Dev server and production build |
| Tailwind CSS 4 | Styling via `@tailwindcss/vite` |

No backend or database is required.

## Getting started

Requires Node.js 20.19+ (or 22.12+).

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── components/
│   ├── App.jsx                      # State, filtering, persistence
│   ├── HeaderSection/
│   │   ├── HeaderSection.jsx
│   │   └── StatCard/StatCard.jsx
│   ├── InputSection/InputSection.jsx
│   └── TaskSection/
│       ├── TaskSection.jsx
│       ├── SegmentedControl/
│       │   ├── SegmentedControl.jsx
│       │   └── Segment/Segment.jsx
│       ├── TaskList/
│       │   ├── TaskList.jsx
│       │   └── Task/Task.jsx
│       └── EmptyState/EmptyState.jsx
├── img/                             # SVG icons
├── index.css                        # Tailwind import, theme, base styles
└── main.jsx
```

## How it works

`App.jsx` owns the task list and the current filter. It derives the filtered tasks and counters, then passes them and the action callbacks down to the presentation components. Each `Task` manages its own edit state, while `InputSection` owns the new-task input value.

### Persistence

Tasks are stored under the `react-todo-list:tasks` key in `localStorage` as a JSON array:

```json
[{ "id": 1, "text": "Buy milk", "checked": false }]
```

Stored data is validated when loaded. Because this is browser storage, tasks are local to each browser and origin — they are not shared between users or devices. Clearing site data resets the list.

## Deployment

The project builds to static files and can be deployed to Vercel:

1. Import this repository in Vercel.
2. Framework preset: **Vite** (auto-detected).
3. Root directory: `./`.
4. Build command: `npm run build`.
5. Output directory: `dist`.

Every push to `main` triggers a new deployment.
