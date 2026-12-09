// Tarjeta de un libro con sus acciones (editar y borrar)
import { Link } from 'react-router-dom'
import { STATUS_LABELS } from '../utils/books'

const BookItem = ({ book, onDelete }) => {
  return (
    <li className="book">
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-meta">{book.author} · {book.year}</p>
        <div className="book-tags">
          <span className={`badge badge-${book.status}`}>{STATUS_LABELS[book.status]}</span>
          {book.rating && <span className="stars">{'★'.repeat(book.rating)}</span>}
        </div>
      </div>

      <div className="book-actions">
        <Link className="button button-secondary" to={`/books/${book.id}/edit`}>Editar</Link>
        <button className="button button-danger" onClick={() => onDelete(book)}>Borrar</button>
      </div>
    </li>
  )
}

export default BookItem
