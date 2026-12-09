// Modelo de usuarios: consultas a la tabla users
// (si falla la base de datos, el error llega al errorHandler)
import pool from '../db/pool.js'

// Buscar un usuario por su nombre (incluye el hash para el login)
async function getUserByUsername(username) {
  const result = await pool.query('SELECT * FROM users WHERE username = $1', [username])
  return result.rows[0] || null
}

// Crear usuario: nunca devolvemos la contraseña
async function createUser(user) {
  const result = await pool.query(
    `INSERT INTO users (username, email, password) VALUES ($1, $2, $3)
     RETURNING id, username, email, created_at`,
    [user.username, user.email, user.passwordHash]
  )
  return result.rows[0]
}

export default { getUserByUsername, createUser }
