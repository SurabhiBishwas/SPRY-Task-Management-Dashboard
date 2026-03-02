import { useState, useEffect } from 'react'
import { TASK_STATUS } from '../constants'
import './TaskForm.css'

const INITIAL = {
  title: '',
  description: '',
  status: TASK_STATUS.PENDING,
  dueDate: '',
}

function TaskForm({ task, onSubmit, onCancel }) {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (task) {
      setValues({
        title: task.title ?? '',
        description: task.description ?? '',
        status: task.status ?? TASK_STATUS.PENDING,
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
      })
    } else {
      setValues(INITIAL)
    }
    setErrors({})
  }, [task])

  function validate() {
    const next = {}
    if (!values.title?.trim()) next.title = 'Title is required'
    if (!values.dueDate) next.dueDate = 'Due date is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  function openDatePicker() {
    const el = document.getElementById('task-due')
    if (el?.showPicker) el.showPicker()
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const payload = {
      ...values,
      title: values.title.trim(),
      description: values.description?.trim() ?? '',
      dueDate: values.dueDate,
    }
    if (task) payload.id = task.id
    onSubmit(payload)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-title">Title</label>
        <input
          id="task-title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          placeholder="Task title"
          className={errors.title ? 'input-error' : ''}
          autoFocus
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>
      <div className="form-group">
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Optional description"
          rows={3}
        />
      </div>
      <div className="form-group">
        <label htmlFor="task-status">Status</label>
        <select
          id="task-status"
          name="status"
          value={values.status}
          onChange={handleChange}
        >
          <option value={TASK_STATUS.PENDING}>{TASK_STATUS.PENDING}</option>
          <option value={TASK_STATUS.IN_PROGRESS}>{TASK_STATUS.IN_PROGRESS}</option>
          <option value={TASK_STATUS.COMPLETED}>{TASK_STATUS.COMPLETED}</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="task-due">Due date</label>
        <input
          id="task-due"
          name="dueDate"
          type="date"
          value={values.dueDate}
          onChange={handleChange}
          onClick={openDatePicker}
          className={['input-date', errors.dueDate ? 'input-error' : ''].filter(Boolean).join(' ')}
        />
        {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {task ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  )
}

export default TaskForm
