import axios from 'axios'
import { getToken } from './auth'

export const api = axios.create({
  baseURL: 'http://localhost:5000', // 👈 your local backend URL
})

api.interceptors.request.use(cfg => {
  const t = getToken()
  
  // ADD THIS LINE FOR DEBUGGING
  console.log('Attaching token:', t) 
  
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})
