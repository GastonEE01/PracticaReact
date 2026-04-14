import React from 'react'
import { Task } from './Task.jsx'

export const TaskList = ({ items, onDelete, onToggle }) => {
  return (
    <div>
      {items.map((item) => (
        <Task
          key={item.id}
          tarea={item}
          onDelete={onDelete}
          onToggle={onToggle}

        />
      ))}
    </div>
  )
}

