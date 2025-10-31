import { useEffect, useState } from 'react'
import { api } from '../api'
import ProjectCard, { Project } from '../components/ProjectCard'
import Loading from '../components/Loading'

export default function Dashboard(){
  // FIX 1: Inisialisasi 'items' sebagai array kosong untuk mencegah eror .map()
  const [items,setItems]=useState<Project[]>([])
  const [title,setTitle]=useState('')
  const [desc,setDesc]=useState('')
  const [err,setErr]=useState('')
  // FIX 2: Tambahkan state 'isLoading' khusus
  const [isLoading, setIsLoading] = useState(true)

  async function load(){
    setErr('')
    setIsLoading(true) // FIX 3: Atur loading ke true sebelum fetch
    try{
      const r = await api.get('/api/projects');
      // Tambahkan pengecekan untuk memastikan data adalah array
      if (Array.isArray(r.data)) {
        setItems(r.data)
      } else {
        console.error("API tidak mengembalikan array:", r.data);
        setErr('Gagal memuat proyek: format data tidak valid');
        setItems([]); // Atur kembali ke array kosong jika terjadi kesalahan data
      }
    } catch {
      setErr('Auth required or API offline')
    } finally {
      setIsLoading(false) // FIX 4: Selalu atur loading ke false setelah selesai (baik sukses atau gagal)
    }
  }
  useEffect(()=>{ load() },[])

  async function create(){
    if(!title.trim()) return
    await api.post('/api/projects',{title, description:desc||undefined})
    setTitle(''); setDesc('');
    await load() // 'load()' akan menangani state loading
  }

  return (
    <div className="card">
      <h2>Projects</h2>
      <div className="row" style={{marginBottom:12}}>
        <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="input" placeholder="Description (optional)" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button className="button" onClick={create}>Create</button>
      </div>
      {err && <div className="error">{err}</div>}

      {/* FIX 5: Gunakan 'isLoading' untuk menampilkan <Loading/> */}
      {isLoading ? <Loading/> : (
        <div className="grid">
          {items.map(p=> (
            <ProjectCard key={p.id} p={p} onDelete={async()=>{ await api.delete(`/api/projects/${p.id}`); await load() }} />
          ))}
        </div>
      )}
    </div>
  )
}