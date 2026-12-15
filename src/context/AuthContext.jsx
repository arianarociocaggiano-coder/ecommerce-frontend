import { createContext, useState, useContext, useEffect } from 'react'
import { api } from '../services/api'
const AuthContext = createContext(null)
function read() {
  try {
    return localStorage.getItem('token')
      ? JSON.parse(localStorage.getItem('user'))
      : null
  } catch {
    return null
  }
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(read)
  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }
  useEffect(() => {
    const sync = () => setUser(read())
    window.addEventListener('session-expired', logout)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('session-expired', logout)
      window.removeEventListener('storage', sync)
    }
  }, [])
  async function login(values) {
    const { token, user } = await api.post('/users/login', values)
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => useContext(AuthContext)
