import { memo } from 'react'
import TaskItem from './TaskItem.jsx'

const TaskList = memo(function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">Aucune tâche pour le moment.</p>
  }
  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />)
      )}
    </ul>
  )
})

export default TaskList

