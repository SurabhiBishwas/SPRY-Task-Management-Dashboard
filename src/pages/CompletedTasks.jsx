import { useMemo, useState } from 'react'
import './AllTasks.css'

function CompletedTasks() {
  const { tasks, updateTask, deleteTask, summary } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const completed = useMemo(() => {
    return [...tasks]
      .filter((t) => t.status === TASK_STATUS.COMPLETED)
      .sort((a, b) => {
        const da = a.dueDate ? new Date(a.dueDate).getTime() : 0
        const db = b.dueDate ? new Date(b.dueDate).getTime() : 0
        return db - da
      })
  }, [tasks])

  const openEdit = (task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(null)
  }

  const handleSubmit = (payload) => {
    updateTask(payload)
    closeModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this task?')) deleteTask(id)
  }

  return (
    <div className="all-tasks page completed-tasks-page">
      <Summary summary={summary} />
      <ul className="task-list">
        {completed.map((task) => (
          <li key={task.id}>
            <TaskCard task={task} onEdit={openEdit} onDelete={handleDelete} />
          </li>
        ))}
      </ul>
      {completed.length === 0 && (
        <p className="empty-state">No completed tasks yet.</p>
      )}
      <Modal isOpen={modalOpen} onClose={closeModal} title="Edit task">
        <TaskForm task={editingTask} onSubmit={handleSubmit} onCancel={closeModal} />
      </Modal>
    </div>
  )
}

export default CompletedTasks
