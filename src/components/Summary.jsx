import { TASK_STATUS } from '../constants'
import './Summary.css'

function Summary({ summary }) {
  const items = [
    { key: TASK_STATUS.PENDING, label: 'Pending', count: summary[TASK_STATUS.PENDING] ?? 0 },
    { key: TASK_STATUS.IN_PROGRESS, label: 'In Progress', count: summary[TASK_STATUS.IN_PROGRESS] ?? 0 },
    { key: TASK_STATUS.COMPLETED, label: 'Completed', count: summary[TASK_STATUS.COMPLETED] ?? 0 },
  ]

  return (
    <div className="summary">
      {items.map(({ key, label, count }) => (
        <div key={key} className="summary-item">
          <span className="summary-label">{label}</span>
          <span className="summary-count">{count}</span>
        </div>
      ))}
    </div>
  )
}

export default Summary
