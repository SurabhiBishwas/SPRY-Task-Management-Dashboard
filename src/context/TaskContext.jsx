import { createContext, useContext, useReducer, useEffect } from 'react'
import { TASK_STATUS, STORAGE_KEY } from '../constants'

const TaskContext = createContext(null)

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {}
}

function taskReducer(state, action) {
  switch (action.type) {
    case 'SET_TASKS':
      return action.payload
    case 'ADD_TASK':
      return [...state, action.payload]
    case 'UPDATE_TASK':
      return state.map((t) => (t.id === action.payload.id ? action.payload : t))
    case 'DELETE_TASK':
      return state.filter((t) => t.id !== action.payload)
    default:
      return state
  }
}

function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, [], () => loadTasks())

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: crypto.randomUUID(),
    }
    dispatch({ type: 'ADD_TASK', payload: newTask })
    return newTask
  }

  const updateTask = (task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task })
  }

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id })
  }

  const summary = {
    [TASK_STATUS.PENDING]: tasks.filter((t) => t.status === TASK_STATUS.PENDING).length,
    [TASK_STATUS.IN_PROGRESS]: tasks.filter((t) => t.status === TASK_STATUS.IN_PROGRESS).length,
    [TASK_STATUS.COMPLETED]: tasks.filter((t) => t.status === TASK_STATUS.COMPLETED).length,
  }

  const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    summary,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used within TaskProvider')
  return ctx
}

export { TaskProvider, useTasks }
