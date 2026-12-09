// Formulario de libro: se usa para crear y para editar
import { useState } from 'react'
import { STATUS_LABELS } from '../utils/books'
import { validateBook } from '../utils/validation'

const EMPTY_BOOK = { title: '', author: '', year: '', status: 'pendiente', rating: '' }

// initialBook: datos para editar (si no, formulario vacío)
// onSubmit: función async que recibe el libro ya validado
const BookForm = ({ initialBook, onSubmit, submitLabel, resetOnSuccess = false }) => {
  // Los campos del formulario se guardan como texto
  const [book, setBook] = useState(
    initialBook
      ? {
          ...initialBook,
          year: String(initialBook.year),
          rating: initialBook.rating ? String(initialBook.rating) : '',
        }
      : EMPTY_BOOK
  )
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  // Actualiza el campo que ha cambiado (usa el "name" del input) y quita su error
  const handleChange = (event) => {
    setBook({ ...book, [event.target.name]: event.target.value })
    setErrors({ ...errors, [event.target.name]: null })
  }

  // Enviar: validar → convertir a números → llamar a onSubmit
  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validateBook(book)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const bookToSend = {
      title: book.title.trim(),
      author: book.author.trim(),
      year: Number(book.year),
      status: book.status,
      // Solo los libros leídos llevan valoración
      rating: book.status === 'leido' && book.rating !== '' ? Number(book.rating) : null,
    }

    setSubmitting(true)
    const ok = await onSubmit(bookToSend)
    setSubmitting(false)

    if (ok && resetOnSuccess) {
      setBook(EMPTY_BOOK)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Título
        <input name="title" value={book.title} onChange={handleChange} />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </label>

      <label>
        Autor
        <input name="author" value={book.author} onChange={handleChange} />
        {errors.author && <span className="field-error">{errors.author}</span>}
      </label>

      <div className="form-row">
        <label>
          Año
          <input name="year" type="number" value={book.year} onChange={handleChange} />
          {errors.year && <span className="field-error">{errors.year}</span>}
        </label>

        <label>
          Estado
          <select name="status" value={book.status} onChange={handleChange}>
            {Object.keys(STATUS_LABELS).map((status) => (
              <option key={status} value={status}>{STATUS_LABELS[status]}</option>
            ))}
          </select>
        </label>

        {/* La valoración solo aparece si el libro está leído */}
        {book.status === 'leido' && (
          <label>
            Valoración
            <select name="rating" value={book.rating} onChange={handleChange}>
              <option value="">Sin valorar</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{'★'.repeat(n)}</option>
              ))}
            </select>
            {errors.rating && <span className="field-error">{errors.rating}</span>}
          </label>
        )}
      </div>

      <button className="button" type="submit" disabled={submitting}>
        {submitting ? 'Guardando...' : submitLabel}
      </button>
    </form>
  )
}

export default BookForm
