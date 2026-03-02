import { TASK_STATUS } from '../constants'
import './TaskCard.css'

function TaskCard({ task, onEdit, onDelete }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }) : ''

  const statusClass = {
    [TASK_STATUS.PENDING]: 'status-pending',
    [TASK_STATUS.IN_PROGRESS]: 'status-progress',
    [TASK_STATUS.COMPLETED]: 'status-completed',
  }[task.status] || ''

  return (
    <article className="task-card">
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        <span className={`task-card-status ${statusClass}`}>{task.status}</span>
      </div>
      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}
      <div className="task-card-footer">
        <time className="task-card-due" dateTime={task.dueDate || undefined}>
          {due || 'No date'}
        </time>
        <div className="task-card-actions">
          <button type="button" className="btn-icon" onClick={() => onEdit(task)} aria-label="Edit task">
            Edit
          </button>
          <button type="button" className="btn-icon btn-icon-danger" onClick={() => onDelete(task.id)} aria-label="Delete task">
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default TaskCard
