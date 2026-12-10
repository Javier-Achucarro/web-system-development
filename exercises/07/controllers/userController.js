// Controladores: qué se hace en cada petición
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'
import { userSchema } from '../schemas/userSchema.js'

export async function signUp(request, response) {
  const result = userSchema.safeParse(request.body)
  if (result.error) {
    return response.status(400).json({ error: result.error.issues[0].message })
  }

  const { username, password } = result.data

  if (userModel.getUserByUsername(username)) {
    return response.status(409).json({ error: 'username already taken' })
  }

  // Solo se guarda el hash de la contraseña, nunca la contraseña en texto plano
  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const newUser = userModel.createUser({ username, passwordHash })

  // Nunca se devuelve la contraseña ni su hash
  response.status(201).json({ id: newUser.id, username: newUser.username })
}

export async function login(request, response) {
  const { username, password } = request.body ?? {}
  const user = userModel.getUserByUsername(username)

  const passwordCorrect = user === null || typeof password !== 'string'
    ? false
    : await bcrypt.compare(password, user.passwordHash)

  if (!(user && passwordCorrect)) {
    return response.status(401).json({ error: 'invalid username or password' })
  }

  const userForToken = {
    username: user.username,
    id: user.id
  }

  // El token caduca en 60*60 segundos, es decir, en una hora
  const token = jwt.sign(userForToken, process.env.SECRET, { expiresIn: 60 * 60 })

  response.status(200).json({ token, username: user.username })
}

export function getProfile(request, response) {
  // request.user lo pone el middleware tokenValidator
  const user = userModel.getUserById(request.user.id)
  if (!user) {
    return response.status(401).json({ error: 'token invalid' })
  }

  response.json({ id: user.id, username: user.username })
}
