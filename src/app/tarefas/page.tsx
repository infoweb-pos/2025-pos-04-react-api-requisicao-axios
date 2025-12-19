"use client"

import { useEffect, useState } from 'react'
import axios from 'axios'

interface Todo {
  id: number
  todo: string
  completed: boolean
  userId: number
}

export default function TarefasPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/todos')
        setTodos(response.data.todos)
      } catch (err) {
        console.error(err)
        setError('Falha ao carregar tarefas')
      } finally {
        setLoading(false)
      }
    }
    fetchTodos()
  }, [])

  if (loading) return <div style={{padding:24}}>Carregando...</div>
  if (error) return <div style={{padding:24, color:'red'}}>{error}</div>

  return (
    <div style={{padding:24}}>
      <h1>Lista de Tarefas</h1>
      <ul>
        {todos.map((t) => (
          <li key={t.id} style={{marginBottom:8}}>
            <input type="checkbox" checked={t.completed} readOnly />{' '}
            <span style={{textDecoration: t.completed ? 'line-through' : 'none'}}>{t.todo}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
