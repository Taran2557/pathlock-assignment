import { useState } from 'react'

export type Task = { id: string; title: string; dueDate?: string; isCompleted: boolean }

export default function TaskItem({t, onSave, onDelete}:{t:Task; onSave:(u:Task)=>void; onDelete:()=>void}){
  const [title,setTitle]=useState(t.title)
  const [due,setDue]=useState(t.dueDate?.substring(0,10) || '')
  const [done,setDone]=useState(t.isCompleted)
  return (
    <div className="row" style={{justifyContent:'space-between', marginBottom:8}}>
      <input className="input" style={{flex:2}} value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="input" type="date" value={due} onChange={e=>setDue(e.target.value)} />
      <label className="row"><input type="checkbox" checked={done} onChange={e=>setDone(e.target.checked)} /> done</label>
      <button className="button" onClick={()=>onSave({id:t.id,title, dueDate:due? new Date(due).toISOString():undefined, isCompleted:done})}>Save</button>
      <button className="button secondary" onClick={onDelete}>Delete</button>
    </div>
  )
}
