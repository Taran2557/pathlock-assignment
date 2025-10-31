import { useState } from 'react'
import { api } from '../api'
import { setToken } from '../auth'
import { useNavigate, Link } from 'react-router-dom'

export default function Register(){
  const nav = useNavigate()
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [fullName,setFullName]=useState('')
  const [err,setErr]=useState('')

  async function submit(e:React.FormEvent){
    e.preventDefault()
    setErr('')
    try{
      const r = await api.post('/api/auth/register',{email,password,fullName})
      setToken(r.data.token)
      nav('/')
    }catch(ex:any){
      setErr(ex?.response?.data || 'Unable to register')
    }
  }

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit} className="row" style={{flexDirection:'column', gap:12}}>
        <div>
          <label>Full name</label>
          <input className="input" value={fullName} onChange={e=>setFullName(e.target.value)} maxLength={100} />
        </div>
        <div>
          <label>Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} required type="email" />
        </div>
        <div>
          <label>Password</label>
          <input className="input" value={password} onChange={e=>setPassword(e.target.value)} required type="password" minLength={6} />
        </div>
        {err && <div className="error">{String(err)}</div>}
        <button className="button" type="submit">Create account</button>
        <div>Have an account? <Link to="/login">Login</Link></div>
      </form>
    </div>
  )
}
