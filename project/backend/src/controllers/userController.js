// Controlador de usuarios: registro y login
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'
import { registerSchema, loginSchema } from '../schemas/userSchema.js'
import { zodErrorMessage } from '../utils/validation.js'

// POST /api/users → registro
export async function signUp(request, response) {
  const result = registerSchema.safeParse(request.body)
  if (result.error) {
    return response.status(400).json({ error: zodErrorMessage(result.error) })
  }
  const { username, email, password } = result.data

  // Nombre de usuario repetido → 409
  const existingUser = await userModel.getUserByUsername(username)
  if (existingUser) {
    return response.status(409).json({ error: 'Ese nombre de usuario ya existe' })
  }

  // Solo guardamos el hash de la contraseña
  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const newUser = await userModel.createUser({ username, email, passwordHash })
  response.status(201).json(newUser)
}

// POST /api/users/login → devuelve un token JWT
export async function login(request, response) {
  const result = loginSchema.safeParse(request.body)
  if (result.error) {
    return response.status(400).json({ error: zodErrorMessage(result.error) })
  }
  const { username, password } = result.data

  // Comparamos la contraseña con el hash guardado
  const user = await userModel.getUserByUsername(username)
  const passwordCorrect = user === null
    ? false
    : await bcrypt.compare(password, user.password)

  if (!(user && passwordCorrect)) {
    return response.status(401).json({ error: 'Usuario o contraseña incorrectos' })
  }

  // El token lleva el id y el username, y caduca en 1 hora
  const userForToken = { id: user.id, username: user.username }
  const token = jwt.sign(userForToken, process.env.SECRET, { expiresIn: 60 * 60 })

  response.status(200).json({ token, id: user.id, username: user.username })
}
