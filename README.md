# Task Management Dashboard

A simple Task Management Dashboard where you can view, add, edit, and delete tasks with filtering, sorting, and local storage persistence.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Features

- **Tasks**: Title, description, status (Pending / In Progress / Completed), due date
- **CRUD**: Add (with validation for title and due date), edit, delete
- **Filter** by status and **sort** by due date
- **Summary** at the top with counts per status
- **Routing**: "All Tasks" and "Completed Tasks" views
- **Persistence**: Tasks saved in `localStorage`

## Tech

- React 18, Vite 5
- React Router 6
- Context API for state
- Reusable components: TaskCard, TaskForm, Modal, Summary
