import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api'
import TaskItem, { Task as TaskType } from '../components/TaskItem'

type Project = { id:string; title:string; description?:string; createdAt:string; tasks: TaskType[] }

export default function ProjectDetails(){
  const { id } = useParams()
  const [p,setP]=useState<Project>()
  const [title,setTitle]=useState('')
  const [due,setDue]=useState('')
  const [sched,setSched]=useState('{' + '\n  "tasks": []\n}')
  const [order,setOrder]=useState<string[]|null>(null)

  async function load(){
    const r = await api.get(`/api/projects/${id}`)
    setP(r.data)
  }
  useEffect(()=>{ load() },[id])

  async function addTask(){
    if(!title.trim()) return
    await api.post(`/api/projects/${id}/tasks`,{title, dueDate: due? new Date(due).toISOString(): undefined})
    setTitle(''); setDue(''); await load()
  }

  async function saveTask(t:TaskType){
    await api.put(`/api/tasks/${t.id}`,{title:t.title, dueDate: t.dueDate, isCompleted: t.isCompleted})
    await load()
  }

  async function delTask(t:TaskType){
    await api.delete(`/api/tasks/${t.id}`)
    await load()
  }

  async function runSchedule(){
    const body = JSON.parse(sched)
    const r = await api.post(`/api/v1/projects/${id}/schedule`, body)
    setOrder(r.data.recommendedOrder)
  }

  if(!p) return <div className="card">Loading…</div>

  return (
    <div className="card">
      <h2>{p.title}</h2>
      <div style={{opacity:.8}}>{p.description}</div>
      <hr/>
      <h3>Tasks</h3>
      <div className="row" style={{marginBottom:12}}>
        <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="input" type="date" value={due} onChange={e=>setDue(e.target.value)} />
        <button className="button" onClick={addTask}>Add</button>
      </div>
      {p.tasks.map(t=> (
        <TaskItem key={t.id} t={t} onSave={saveTask} onDelete={()=>delTask(t)} />
      ))}

      <hr/>
      <h3>Smart Scheduler</h3>
      <p>Paste JSON matching the API, then run.</p>
      <textarea className="input" style={{height:160}} value={sched} onChange={e=>setSched(e.target.value)} />
      <div className="row" style={{marginTop:8}}>
        <button className="button" onClick={runSchedule}>Get Order</button>
        {order && <span className="badge">{order.join(' → ')}</span>}
      </div>
    </div>
  )
}
