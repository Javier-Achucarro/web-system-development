// Logger: muestra cada petición (sin el body, para no imprimir contraseñas)
const requestLogger = (request, response, next) => {
  console.log(`${new Date().toISOString()}  ${request.method} ${request.path}`)
  next()
}

export default requestLogger
