// Modelo: los usuarios se guardan en memoria (sin base de datos)
// Cada usuario tiene la forma { id, username, passwordHash }
const users = []
let nextId = 1

function getUserByUsername(username) {
  return users.find((user) => user.username === username) || null
}

function getUserById(id) {
  return users.find((user) => user.id === id) || null
}

function createUser(user) {
  const newUser = {
    id: nextId++,
    username: user.username,
    passwordHash: user.passwordHash
  }
  users.push(newUser)
  return newUser
}

export default { getUserByUsername, getUserById, createUser }
