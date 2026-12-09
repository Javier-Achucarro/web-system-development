// Datos y ayudas relacionadas con los libros

// Estados posibles y su texto en pantalla
export const STATUS_LABELS = {
  pendiente: 'Pendiente',
  leyendo: 'Leyendo',
  leido: 'Leído',
}

// Mensaje de error a partir de un error de axios
export const getErrorMessage = (error) => {
  if (error.response && error.response.data && error.response.data.error) {
    return error.response.data.error
  }
  return 'No se ha podido conectar con el servidor'
}

// ¿La sesión ya no es válida? (token caducado o incorrecto)
export const isAuthError = (error) =>
  Boolean(error.response && error.response.status === 401)
