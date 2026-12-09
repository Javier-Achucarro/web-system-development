// Contexto de sesión: usuario logueado, login y logout para toda la app
import { useState, createContext } from 'react'
import authService from '../services/auth'
import bookService from '../services/books'

const STORAGE_KEY = 'loggedBibliotecaUser'

// Al cargar la página recuperamos la sesión guardada en localStorage (si hay)
const savedUser = JSON.parse(window.localStorage.getItem(STORAGE_KEY))
if (savedUser) {
  bookService.setToken(savedUser.token)
}

export const AuthContext = createContext({
  user: null,
  login: async () => {},
  logout: () => {},
})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(savedUser)

  // Login: pide el token, lo guarda en localStorage y en el servicio de libros
  const login = async (credentials) => {
    const loggedUser = await authService.login(credentials)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser))
    bookService.setToken(loggedUser.token)
    setUser(loggedUser)
  }

  // Logout: borra la sesión
  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    bookService.setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
