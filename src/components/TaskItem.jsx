import { memo, useState, useCallback } from 'react'

const TaskItem = memo(function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)

  const handleSave = useCallback(() => {
    const trimmed = editTitle.trim()
    if (trimmed && trimmed !== task.title) {
      onUpdate(task.id, trimmed)
    }
    setIsEditing(false)
  }, [editTitle, task.id, task.title, onUpdate])

  const handleCancel = useCallback(() => {
    setEditTitle(task.title)
    setIsEditing(false)
  }, [task.title])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }, [handleSave, handleCancel])

  return (
    <li className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded border border-gray-200 bg-white px-3 py-2 gap-2 sm:gap-0">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="size-4 accent-indigo-600 flex-shrink-0"
        />
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm sm:text-base min-w-0"
            autoFocus
          />
        ) : (
          <span className={`${task.done ? 'line-through text-gray-400' : 'text-gray-900'} text-sm sm:text-base truncate`}>{task.title}</span>
        )}
      </div>
      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="text-xs sm:text-sm text-green-600 hover:underline px-1"
            >
              Sauvegarder
            </button>
            <button
              onClick={handleCancel}
              className="text-xs sm:text-sm text-gray-600 hover:underline px-1"
            >
              Annuler
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="text-xs sm:text-sm text-blue-600 hover:underline px-1"
            >
              Modifier
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-xs sm:text-sm text-red-600 hover:underline px-1"
            >
              Supprimer
            </button>
          </>
        )}
      </div>
    </li>
  )
})

export default TaskItem

