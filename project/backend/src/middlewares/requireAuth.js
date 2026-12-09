// Middleware de autenticación: comprueba el token "Bearer" de la petición
import jwt from 'jsonwebtoken'

// Saca el token de la cabecera Authorization: Bearer <token>
const getTokenFrom = (request) => {
  const authorization = request.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    return authorization.replace('Bearer ', '')
  }
  return null
}

// Si el token es válido guarda el usuario en request.user; si no, 401
const requireAuth = (request, response, next) => {
  const token = getTokenFrom(request)
  if (!token) {
    return response.status(401).json({ error: 'Falta el token' })
  }

  let decodedToken
  try {
    // verify comprueba la firma y la caducidad; solo aceptamos HS256 (nunca "none")
    decodedToken = jwt.verify(token, process.env.SECRET, { algorithms: ['HS256'] })
  } catch (error) {
    const message = error.name === 'TokenExpiredError'
      ? 'La sesión ha caducado'
      : 'Token no válido'
    return response.status(401).json({ error: message })
  }

  if (!decodedToken.id) {
    return response.status(401).json({ error: 'Token no válido' })
  }

  request.user = { id: decodedToken.id, username: decodedToken.username }
  next()
}

export default requireAuth
