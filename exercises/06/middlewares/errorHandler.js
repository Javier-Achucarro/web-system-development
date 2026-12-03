// Errores que llegan con next(error) o desde un controlador async
const errorHandler = (error, request, response, next) => {
  // JSON mal escrito en el body (lo lanza express.json())
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'malformatted JSON' })
  }

  console.error(error.message)
  response.status(500).json({ error: 'internal server error' })
}

export default errorHandler
