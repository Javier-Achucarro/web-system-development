// Rutas que no existen → 404
const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: 'Ruta no encontrada' })
}

export default unknownEndpoint
