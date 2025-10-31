import { useState } from 'react'
import { api } from '../api'
import { setToken } from '../auth'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const nav = useNavigate()
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState('')

  async function submit(e:React.FormEvent){
    e.preventDefault()
    setErr('')
    try{
      const r = await api.post('/api/auth/login',{email,password})
      setToken(r.data.token)
      nav('/')
    }catch{
      setErr('Invalid credentials')
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit} className="row" style={{flexDirection:'column', gap:12}}>
        <div>
          <label>Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} required type="email" />
        </div>
        <div>
          <label>Password</label>
          <input className="input" value={password} onChange={e=>setPassword(e.target.value)} required type="password" minLength={6} />
        </div>
        {err && <div className="error">{err}</div>}
        <button className="button" type="submit">Sign in</button>
        <div>New here? <Link to="/register">Create account</Link></div>
      </form>
    </div>
  )
}
