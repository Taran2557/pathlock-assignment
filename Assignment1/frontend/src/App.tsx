import React, { useEffect, useState } from 'react'
import { api } from './api'

type TaskItem = { id: string; description: string; isCompleted: boolean }

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [desc, setDesc] = useState('')
  const [filter, setFilter] = useState<'all'|'active'|'completed'>('all')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string>('')

  const fetchTasks = async () => {
    setLoading(true)
    setErr('')
    try {
      const res = await api.get<TaskItem[]>('/api/tasks')
      setTasks(res.data)
    } catch (e:any) {
      setErr(e?.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [])

  const addTask = async () => {
    if (!desc.trim()) return
    setLoading(true)
    try {
      await api.post('/api/tasks', { description: desc })
      setDesc('')
      fetchTasks()
    } finally { setLoading(false) }
  }

  const toggle = async (t: TaskItem) => {
    await api.put(`/api/tasks/${t.id}`, { description: t.description, isCompleted: !t.isCompleted })
    fetchTasks()
  }

  const del = async (id: string) => {
    await api.delete(`/api/tasks/${id}`)
    fetchTasks()
  }

  const view = tasks.filter(t => {
    if (filter==='active') return !t.isCompleted
    if (filter==='completed') return t.isCompleted
    return true
  })

  return (
    <div className="container py-4">
      <h1 className="mb-3">Basic Task Manager</h1>
      <div className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Task description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button className="btn btn-primary" onClick={addTask}>Add</button>
      </div>
      <div className="mb-3 d-flex gap-2">
        <button className={`btn btn-${filter==='all'?'dark':'outline-dark'}`} onClick={()=>setFilter('all')}>All</button>
        <button className={`btn btn-${filter==='active'?'dark':'outline-dark'}`} onClick={()=>setFilter('active')}>Active</button>
        <button className={`btn btn-${filter==='completed'?'dark':'outline-dark'}`} onClick={()=>setFilter('completed')}>Completed</button>
      </div>
      {loading && <div className="alert alert-info">Loading...</div>}
      {err && <div className="alert alert-danger">{err}</div>}
      <ul className="list-group">
        {view.map(t => (
          <li className="list-group-item d-flex align-items-center justify-content-between" key={t.id}>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" checked={t.isCompleted} onChange={()=>toggle(t)} id={t.id} />
              <label className={`form-check-label ms-2 ${t.isCompleted?'text-decoration-line-through':''}`} htmlFor={t.id}>{t.description}</label>
            </div>
            <button className="btn btn-sm btn-outline-danger" onClick={()=>del(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-3">Set VITE_API_BASE to your API base URL if needed.</p>
    </div>
  )
}
