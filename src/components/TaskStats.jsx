import { memo } from 'react'

const TaskStats = memo(function TaskStats({ total, done, remaining }) {
  return (
    <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm">
      <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-gray-700">Total: {total}</span>
      <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-green-700">Faites: {done}</span>
      <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-amber-700">Restantes: {remaining}</span>
    </div>
  )
})

export default TaskStats