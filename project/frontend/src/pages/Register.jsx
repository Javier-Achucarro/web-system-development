// Página de registro: crea la cuenta y entra directamente
import { useContext, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import authService from '../services/auth'
import Notification from '../components/Notification'
import { validateRegister } from '../utils/validation'
import { getErrorMessage } from '../utils/books'

const EMPTY_FORM = { username: '', email: '', password: '', confirmPassword: '' }

const Register = () => {
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  if (user) {
    return <Navigate to="/books" replace />
  }

  // Actualiza el campo que ha cambiado y quita su error
  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setErrors({ ...errors, [event.target.name]: null })
  }

  // Enviar: validar → registrar → login automático
  const handleRegister = async (event) => {
    event.preventDefault()
    setErrorMessage(null)

    const validationErrors = validateRegister(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setLoading(true)
    try {
      const username = form.username.trim()
      await authService.register({ username, email: form.email.trim(), password: form.password })
      await login({ username, password: form.password })
      navigate('/books')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
      setLoading(false)
    }
  }

  return (
    <section className="auth card">
      <h1>Crear cuenta</h1>
      <Notification message={errorMessage} type="error" />

      <form className="form" onSubmit={handleRegister} noValidate>
        <label>
          Usuario
          <input name="username" value={form.username} onChange={handleChange} />
          {errors.username && <span className="field-error">{errors.username}</span>}
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>

        <label>
          Contraseña
          <input name="password" type="password" value={form.password} onChange={handleChange} />
          <span className="field-hint">Mínimo 8 caracteres, con mayúscula, minúscula y número</span>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </label>

        <label>
          Repite la contraseña
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
        </label>

        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Creando cuenta...' : 'Registrarse'}
        </button>
      </form>

      <p className="auth-switch">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </section>
  )
}

export default Register
