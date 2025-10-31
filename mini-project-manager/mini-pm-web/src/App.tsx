import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProjectDetails from './pages/ProjectDetails'
import { clearToken, getToken } from './auth'

export default function App(){
  const nav = useNavigate()
  const logged = !!getToken()
  return (
    <div className="container">
      <div className="row" style={{justifyContent:'space-between', marginBottom:16}}>
        <Link to="/">MiniProjectManager</Link>
        <div className="row">
          {logged ? (
            <>
              <Link to="/">Dashboard</Link>
              <button className="button secondary" onClick={()=>{clearToken(); nav('/login')}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/projects/:id" element={<ProjectDetails/>} />
      </Routes>
    </div>
  )
}
