// Funciones de ayuda para validar

// Id válido: entero positivo que cabe en un "integer" de Postgres
export const isValidId = (id) => Number.isInteger(id) && id > 0 && id <= 2147483647

// Junta los mensajes de error de Zod en un solo texto
export const zodErrorMessage = (zodError) =>
  zodError.issues.map((issue) => issue.message).join('. ')
