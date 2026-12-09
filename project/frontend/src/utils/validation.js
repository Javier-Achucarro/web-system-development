// Validación de formularios en el cliente (mismas reglas que el backend)
// Cada función devuelve un objeto { campo: 'mensaje' }; vacío si todo está bien

// Registro
export const validateRegister = ({ username, email, password, confirmPassword }) => {
  const errors = {}

  if (username.trim().length < 3) {
    errors.username = 'Mínimo 3 caracteres'
  } else if (username.trim().length > 30) {
    errors.username = 'Máximo 30 caracteres'
  }

  if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = 'El email no es válido'
  }

  if (password.length < 8) {
    errors.password = 'Mínimo 8 caracteres'
  } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = 'Debe tener mayúscula, minúscula y número'
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = 'Las contraseñas no coinciden'
  }

  return errors
}

// Login
export const validateLogin = ({ username, password }) => {
  const errors = {}
  if (!username.trim()) errors.username = 'El usuario es obligatorio'
  if (!password) errors.password = 'La contraseña es obligatoria'
  return errors
}

// Libro
export const validateBook = ({ title, author, year, status, rating }) => {
  const errors = {}

  if (!title.trim()) errors.title = 'El título es obligatorio'
  if (!author.trim()) errors.author = 'El autor es obligatorio'

  const yearNumber = Number(year)
  if (year === '' || !Number.isInteger(yearNumber) || yearNumber < 0 || yearNumber > 9999) {
    errors.year = 'Año entero entre 0 y 9999'
  }

  if (status === 'leido' && rating !== '') {
    const ratingNumber = Number(rating)
    if (!Number.isInteger(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
      errors.rating = 'Valoración de 1 a 5'
    }
  }

  return errors
}
