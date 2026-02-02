// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
function TodoItem() {
  return <li>A Single Task</li>
}

function TodoList() {
  return <ul>
    <TodoItem></TodoItem>
    <TodoItem></TodoItem>
  </ul>
}

function App() {
  return (
    <div>
      <TodoList></TodoList>
      <TodoList></TodoList>
    </div>
  )
}

export default App
