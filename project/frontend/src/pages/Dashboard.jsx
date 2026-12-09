// Panel principal: lista de libros del usuario + crear, filtrar y borrar
import { useContext, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import bookService from '../services/books'
import BookForm from '../components/BookForm'
import BookItem from '../components/BookItem'
import Notification from '../components/Notification'
import Togglable from '../components/Togglable'
import { STATUS_LABELS, getErrorMessage, isAuthError } from '../utils/books'

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const bookFormRef = useRef()

  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('todos')
  const [notification, setNotification] = useState({ message: null, type: 'success' })

  // Muestra un aviso durante 4 segundos
  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification({ message: null, type }), 4000)
  }

  // Si la sesión ha caducado → logout y al login; si no, mostrar el error
  const handleError = (error) => {
    if (isAuthError(error)) {
      logout()
      navigate('/login')
      return
    }
    notify(getErrorMessage(error), 'error')
  }

  // Cargar los libros al entrar en la página
  useEffect(() => {
    bookService
      .getAll()
      .then((initialBooks) => setBooks(initialBooks))
      .catch((error) => handleError(error))
      .finally(() => setLoading(false))
  }, [])

  // Crear libro (lo llama BookForm); devuelve true si ha ido bien
  const addBook = async (newBook) => {
    try {
      const createdBook = await bookService.create(newBook)
      setBooks([createdBook].concat(books))
      bookFormRef.current.toggleVisibility()
      notify(`"${createdBook.title}" añadido`)
      return true
    } catch (error) {
      handleError(error)
      return false
    }
  }

  // Borrar libro tras confirmar
  const deleteBook = async (book) => {
    if (!window.confirm(`¿Borrar "${book.title}"?`)) {
      return
    }
    try {
      await bookService.remove(book.id)
      setBooks(books.filter((b) => b.id !== book.id))
      notify(`"${book.title}" borrado`)
    } catch (error) {
      handleError(error)
    }
  }

  // Contador por estado y lista filtrada
  const countByStatus = (status) => books.filter((b) => b.status === status).length
  const booksToShow = filter === 'todos' ? books : books.filter((b) => b.status === filter)

  return (
    <section>
      <h1>Libros de {user.username}</h1>
      <Notification message={notification.message} type={notification.type} />

      {/* Resumen */}
      <div className="stats">
        <div className="stat"><strong>{books.length}</strong> Total</div>
        {Object.keys(STATUS_LABELS).map((status) => (
          <div key={status} className="stat">
            <strong>{countByStatus(status)}</strong> {STATUS_LABELS[status]}
          </div>
        ))}
      </div>

      {/* Formulario de nuevo libro (oculto hasta pulsar el botón) */}
      <Togglable buttonLabel="+ Añadir libro" ref={bookFormRef}>
        <h2>Nuevo libro</h2>
        <BookForm onSubmit={addBook} submitLabel="Guardar" resetOnSuccess />
      </Togglable>

      {/* Filtro por estado */}
      <div className="filters">
        {['todos', ...Object.keys(STATUS_LABELS)].map((status) => (
          <button
            key={status}
            className={`chip ${filter === status ? 'chip-active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status === 'todos' ? 'Todos' : STATUS_LABELS[status]}
          </button>
        ))}
      </div>

      {/* Lista: cargando / vacía / con libros */}
      {loading ? (
        <p className="info">Cargando libros...</p>
      ) : booksToShow.length === 0 ? (
        <p className="info">No hay libros en esta sección.</p>
      ) : (
        <ul className="book-list">
          {booksToShow.map((book) => (
            <BookItem key={book.id} book={book} onDelete={deleteBook} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default Dashboard
