// Servicio de libros: CRUD contra la API enviando el token
import axios from 'axios'

const baseUrl = import.meta.env.VITE_API_BASE_URL
const booksUrl = `${baseUrl}/books`

// Token privado del módulo; lo cambia AuthContext al hacer login/logout
let token = null

const setToken = (newToken) => {
  token = newToken ? `Bearer ${newToken}` : null
}

// Cabecera Authorization para cada petición
const getConfig = () => ({ headers: { Authorization: token } })

const getAll = async () => {
  const response = await axios.get(booksUrl, getConfig())
  return response.data
}

const getById = async (id) => {
  const response = await axios.get(`${booksUrl}/${id}`, getConfig())
  return response.data
}

const create = async (newBook) => {
  const response = await axios.post(booksUrl, newBook, getConfig())
  return response.data
}

const update = async (id, book) => {
  const response = await axios.put(`${booksUrl}/${id}`, book, getConfig())
  return response.data
}

const remove = async (id) => {
  await axios.delete(`${booksUrl}/${id}`, getConfig())
}

export default { setToken, getAll, getById, create, update, remove }
