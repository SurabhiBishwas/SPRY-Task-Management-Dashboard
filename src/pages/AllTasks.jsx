import { useState, useMemo } from 'react'
import { useTasks } from '../context/TaskContext'
import { TASK_STATUS } from '../constants'
import Summary from '../components/Summary'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import Modal from '../components/Modal'
import './AllTasks.css'

function AllTasks() {
  const { tasks, addTask, updateTask, deleteTask, summary } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [statusFilter, setStatusFilter] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')

  const filteredAndSorted = useMemo(() => {
    let list = statusFilter
      ? tasks.filter((t) => t.status === statusFilter)
      : [...tasks]
    list = [...list].sort((a, b) => {
      const da = a.dueDate ? new Date(a.dueDate).getTime() : 0
      const db = b.dueDate ? new Date(b.dueDate).getTime() : 0
      return sortOrder === 'asc' ? da - db : db - da
    })
    return list
  }, [tasks, statusFilter, sortOrder])

  const openAdd = () => {
    setEditingTask(null)
    setModalOpen(true)
  }

  const openEdit = (task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(null)
  }

  const handleSubmit = (payload) => {
    if (editingTask) {
      updateTask(payload)
    } else {
      addTask(payload)
    }
    closeModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this task?')) deleteTask(id)
  }

  return (
    <div className="all-tasks page">
      <Summary summary={summary} />
      <section className="dashboard-toolbar">
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          Add task
        </button>
        <div className="toolbar-controls">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            <option value={TASK_STATUS.PENDING}>{TASK_STATUS.PENDING}</option>
            <option value={TASK_STATUS.IN_PROGRESS}>{TASK_STATUS.IN_PROGRESS}</option>
            <option value={TASK_STATUS.COMPLETED}>{TASK_STATUS.COMPLETED}</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="filter-select"
            aria-label="Sort by due date"
          >
            <option value="asc">Due date: earliest first</option>
            <option value="desc">Due date: latest first</option>
          </select>
        </div>
      </section>
      <ul className="task-list">
        {filteredAndSorted.map((task) => (
          <li key={task.id}>
            <TaskCard task={task} onEdit={openEdit} onDelete={handleDelete} />
          </li>
        ))}
      </ul>
      {filteredAndSorted.length === 0 && (
        <p className="empty-state">No tasks match. Add one or change the filter.</p>
      )}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingTask ? 'Edit task' : 'New task'}>
        <TaskForm task={editingTask} onSubmit={handleSubmit} onCancel={closeModal} />
      </Modal>
    </div>
  )
}

export default AllTasks
