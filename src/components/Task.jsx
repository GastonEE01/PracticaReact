import React from 'react'

export const Task = ({ tarea, onDelete, onToggle }) => {
  return (
    <div>
      <span
        style={{
          textDecoration: tarea.completed ? 'line-through' : 'none'
        }}
      >
        {tarea.text}
      </span>

      <input
        type="checkbox"
        checked={tarea.completed}
        onChange={() => onToggle(tarea.id)}
      />

      <button onClick={() => onDelete(tarea.id)}>
        Eliminar
      </button>

      
    </div>
  )
}

