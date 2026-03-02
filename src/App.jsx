import { Routes, Route, NavLink } from 'react-router-dom'
import AllTasks from './pages/AllTasks'
import CompletedTasks from './pages/CompletedTasks'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Task Management</h1>
        <nav className="app-nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
            All Tasks
          </NavLink>
          <NavLink to="/completed" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Completed Tasks
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<AllTasks />} />
          <Route path="/completed" element={<CompletedTasks />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
