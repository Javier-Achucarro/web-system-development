// Servicio de autenticación: peticiones de registro y login
import axios from 'axios'

const baseUrl = import.meta.env.VITE_API_BASE_URL
const usersUrl = `${baseUrl}/users`

// POST /users → crea el usuario
const register = async (newUser) => {
  const response = await axios.post(usersUrl, newUser)
  return response.data
}

// POST /users/login → devuelve { token, id, username }
const login = async (credentials) => {
  const response = await axios.post(`${usersUrl}/login`, credentials)
  return response.data
}

export default { register, login }
