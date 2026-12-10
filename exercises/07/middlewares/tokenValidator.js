// Middleware que protege las rutas: lee el token Bearer y lo comprueba con jwt.verify
import jwt from 'jsonwebtoken'

const getTokenFrom = (request) => {
  const authorization = request.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    return authorization.replace('Bearer ', '')
  }
  return null
}

const tokenValidator = (request, response, next) => {
  const token = getTokenFrom(request)
  if (!token) {
    return response.status(401).json({ error: 'token missing' })
  }

  try {
    // jwt.verify comprueba la firma (no basta con jwt.decode).
    // Solo se permite HS256, así los tokens con alg "none" se rechazan.
    const decodedToken = jwt.verify(token, process.env.SECRET, {
      algorithms: ['HS256']
    })
    if (!decodedToken.id) {
      return response.status(401).json({ error: 'token invalid' })
    }
    request.user = { id: decodedToken.id, username: decodedToken.username }
    next()
  } catch (error) {
    // Token modificado, sin firma, mal firmado o caducado: 401, nunca 500
    const message = error.name === 'TokenExpiredError' ? 'token expired' : 'token invalid'
    return response.status(401).json({ error: message })
  }
}

export default tokenValidator
