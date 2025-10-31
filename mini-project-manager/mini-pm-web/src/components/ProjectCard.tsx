import { Link } from 'react-router-dom'

export type Task = { id: string; title: string; dueDate?: string; isCompleted: boolean }
export type Project = { id: string; title: string; description?: string; createdAt: string; tasks: Task[] }

export default function ProjectCard({p, onDelete}:{p:Project; onDelete:()=>void}){
  const done = p.tasks.filter(t=>t.isCompleted).length
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div>
          <h3 style={{margin:'4px 0'}}>{p.title}</h3>
          <div style={{opacity:.8}}>{p.description}</div>
          <div className="row" style={{marginTop:8}}>
            <span className="badge">{done}/{p.tasks.length} done</span>
            <span className="badge">{new Date(p.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="row">
          <Link className="button" to={`/projects/${p.id}`}>Open</Link>
          <button className="button secondary" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  )
}
