import { useCallback, useMemo, useState } from 'react'
import TaskForm from '../components/TaskForm.jsx'
import TaskList from '../components/TaskList.jsx'
import TaskStats from '../components/TaskStats.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function TasksPage() {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [filter, setFilter] = useState('all') // all | active | done

  const addTask = useCallback((title) => {
    setTasks((prev) => [
      { id: crypto.randomUUID(), title, done: false },
      ...prev,
    ])
  }, [setTasks])

  const toggleTask = useCallback((id) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t))
  }, [setTasks])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [setTasks])

  const updateTask = useCallback((id, newTitle) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, title: newTitle } : t))
  }, [setTasks])

  const clearCompleted = useCallback(() => {
    const hasDone = tasks.some((t) => t.done)
    if (!hasDone) return
    const ok = confirm('Supprimer toutes les tâches faites ?')
    if (!ok) return
    setTasks((prev) => prev.filter((t) => !t.done))
  }, [tasks, setTasks])

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((t) => t.done).length
    const remaining = total - done
    return { total, done, remaining }
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.done)
    if (filter === 'done') return tasks.filter((t) => t.done)
    return tasks
  }, [tasks, filter])

  return (
    <div className="space-y-4 sm:space-y-6 bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/50">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <h2 className="text-lg sm:text-xl font-semibold">Tâches</h2>
        <TaskStats {...stats} />
      </div>
      <TaskForm onAdd={addTask} />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div className="inline-flex rounded-xl bg-white/70 backdrop-blur-sm border border-gray-200/60 shadow-sm p-1 w-full sm:w-auto">
          {['all','active','done'].map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={(filter === key ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:text-indigo-600') + ' px-2 sm:px-3 py-1.5 rounded-lg transition-colors text-xs sm:text-sm flex-1 sm:flex-none'}
            >
              {key === 'all' ? 'Toutes' : key === 'active' ? 'Actives' : 'Faites'}
            </button>
          ))}
        </div>
        <button
          onClick={clearCompleted}
          className="text-xs sm:text-sm text-red-600 hover:text-red-700 disabled:text-gray-400 disabled:cursor-not-allowed text-center sm:text-left"
          disabled={!tasks.some((t) => t.done)}
        >
          Supprimer les faites
        </button>
      </div>

      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} onUpdate={updateTask} />
    </div>
  )
}

export default TasksPage

