import React from 'react'
import { useTheme } from './ThemeContext'



export const Task = ({ tarea, onDelete, onToggle }) => {
  const { darkMode, } = useTheme()
  
  return (
    <div style = {{
      backgroundColor: darkMode ? '#000000' : '#ee0f0f',
      color: darkMode ? '#ffffff' : '#b69393',}}>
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

