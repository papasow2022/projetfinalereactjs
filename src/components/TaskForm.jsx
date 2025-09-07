import { useState, memo, useCallback } from 'react'

const TaskForm = memo(function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }, [title, onAdd])

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
      <input
        className="flex-1 rounded border border-gray-300 px-3 py-2 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm sm:text-base"
        placeholder="Ajouter une tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 sm:px-5 py-2 sm:py-2.5 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition text-sm sm:text-base" type="submit">
        Ajouter
      </button>
    </form>
  )
})

export default TaskForm

