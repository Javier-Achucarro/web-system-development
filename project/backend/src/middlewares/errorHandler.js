// Manejador de errores: siempre responde con JSON { error }
const errorHandler = (error, request, response, next) => {
  // Body con JSON mal escrito
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'JSON mal formado' })
  }

  // Valor repetido en una columna UNIQUE de Postgres (p. ej. username)
  if (error.code === '23505') {
    return response.status(409).json({ error: 'Ese valor ya existe' })
  }

  console.error(error)

  // En desarrollo enseñamos el mensaje real; en producción uno genérico
  const message = process.env.NODE_ENV === 'development'
    ? error.message
    : 'Error interno del servidor'
  response.status(500).json({ error: message })
}

export default errorHandler
