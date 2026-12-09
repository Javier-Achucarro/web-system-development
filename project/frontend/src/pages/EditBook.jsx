// Página para editar un libro (/books/:id/edit)
import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import bookService from '../services/books'
import BookForm from '../components/BookForm'
import Notification from '../components/Notification'
import { getErrorMessage, isAuthError } from '../utils/books'

const EditBook = () => {
  const { id } = useParams()
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState(null)

  // Si la sesión ha caducado → logout y al login; si no, mostrar el error
  const handleError = (error) => {
    if (isAuthError(error)) {
      logout()
      navigate('/login')
      return
    }
    setErrorMessage(getErrorMessage(error))
  }

  // Cargar el libro a editar
  useEffect(() => {
    bookService
      .getById(id)
      .then((loadedBook) => setBook(loadedBook))
      .catch((error) => handleError(error))
      .finally(() => setLoading(false))
  }, [id])

  // Guardar cambios y volver a la lista
  const saveBook = async (updatedBook) => {
    try {
      await bookService.update(id, updatedBook)
      navigate('/books')
      return true
    } catch (error) {
      handleError(error)
      return false
    }
  }

  return (
    <section className="card edit">
      <h1>Editar libro</h1>
      <Notification message={errorMessage} type="error" />

      {loading && <p className="info">Cargando...</p>}
      {/* El formulario se pinta cuando el libro ya ha llegado */}
      {book && <BookForm initialBook={book} onSubmit={saveBook} submitLabel="Guardar cambios" />}

      <p><Link to="/books">← Volver a mis libros</Link></p>
    </section>
  )
}

export default EditBook
