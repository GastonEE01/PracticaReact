import { useState,useEffect,useRef,useMemo } from 'react'
import {Task} from './components/Task.jsx'
import {TaskList} from './components/TaskList.jsx'
import './App.css'
import { useTheme } from './components/ThemeContext.jsx'
/*
NOTA:
**`<li>` vs `<p>`**: En el ejercicio sugeria usar `<li>` porque semanticamente una lista de tareas deberia ser una `<ul>` con `<li>`. Pero funciona igual con `<p>`, es solo buena practica.
**`key={index}`**: Funciona, pero usar el indice como key no es ideal cuando vas a agregar/eliminar items (lo vas a ver en el Nivel 3). Por ahora esta bien.
**`import React from 'react'`**: En React 17+ ya no es necesario importar React para JSX. Podes quitarlo si queres.

[...tareas, nuevaTarea] = copiá lo que ya había y agregá una nueva tarea
useState([]) → no hay tareas

setTareas([...tareas, nueva]) → ahora hay 1

setTareas([...tareas, otra]) → ahora hay 2
*/


function App() {


  const [input, setInput] = useState('')
  const [tareas,setTareas] = useState(() => {
    const saved = localStorage.getItem('tareas')
    return saved ? JSON.parse(saved) : []
  })
  const inputRef = useRef(null)

  useEffect(() => {
  localStorage.setItem('tareas', JSON.stringify(tareas))
}, [tareas])

const estadisticas = useMemo(() => {
  console.log('Calculando estadísticas...')// para ver cuando se calcula
  const total = tareas.length
  const completadas = tareas.filter(t => t.completed).length
  const pendientes = total - completadas 
  const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0
  return { total, completadas, pendientes, porcentaje }

}, [tareas])

const [count, setCount] = useState(0) 
/*
    // Guardar
 useEffect(() => {
  localStorage.setItem('tareas', JSON.stringify(tareas))
}, [tareas])

// Cargar (al montar)
 useEffect(() => {
  const saved = localStorage.getItem('tareas')
  if (saved) setTareas(JSON.parse(saved))
}, [])
  */


// Si tareas = ['Tarea 1', 'Tarea 2']
// Y input = 'Tarea 3'
const { darkMode, toggleDarkMode } = useTheme()

  const addTarea = () => {
    if (input.trim() === '') return;
    setTareas([...tareas, {id: Date.now(), text: input, completed: false}]);
    setInput('');
    inputRef.current.focus()

  }

  const deleteTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  }

const toggleTarea = (id) => {
      return setTareas(tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea
      ));
    }

  const [filtro, setFiltro] = useState('todas')
  const tareasFiltradas = tareas.filter((tarea) => {
        if (filtro === 'pendientes') return !tarea.completed
        if (filtro === 'completadas') return tarea.completed 
        return true
  })

  return (
    <> 
     <input
        ref={inputRef} 
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTarea}>
        Agregar
      </button>

      <button onClick={() => inputRef.current.focus()}>
        Ir al input
      </button>
      <TaskList
        items={tareasFiltradas}
        onDelete={deleteTarea}
        onToggle={toggleTarea}

        
      />

      <button onClick={() => setFiltro('todas')}>
  Todas
</button>

<button onClick={() => setFiltro('pendientes')}>
  Pendientes
</button>

<button onClick={() => setFiltro('completadas')}>
  Completadas
</button>
      

      <p>Total: {estadisticas.total}</p>
      <p>Completadas: {estadisticas.completadas}</p>
      <p>Pendientes: {estadisticas.pendientes}</p>
      <p>Porcentaje: {estadisticas.porcentaje}%</p>

      <button onClick = {() => setCount(count + 1)}>Contador</button>
    
    <button onClick={toggleDarkMode}>
  {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
</button>
    </>

  
  )
}


export default App
