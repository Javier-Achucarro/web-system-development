// Controlador de libros: CRUD del usuario logueado (request.user lo pone requireAuth)
import bookModel from '../models/bookModel.js'
import { bookSchema } from '../schemas/bookSchema.js'
import { isValidId, zodErrorMessage } from '../utils/validation.js'

// GET /api/books → libros del usuario
export async function getBooks(request, response) {
  const books = await bookModel.getBooksByUser(request.user.id)
  response.json(books)
}

// GET /api/books/:id → un libro
export async function getBook(request, response) {
  const id = Number(request.params.id)
  if (!isValidId(id)) {
    return response.status(400).json({ error: 'Id no válido' })
  }

  const book = await bookModel.getBookById(id, request.user.id)
  if (!book) {
    return response.status(404).json({ error: 'Libro no encontrado' })
  }
  response.json(book)
}

// POST /api/books → crear libro
export async function createBook(request, response) {
  const result = bookSchema.safeParse(request.body)
  if (result.error) {
    return response.status(400).json({ error: zodErrorMessage(result.error) })
  }

  const newBook = await bookModel.createBook(result.data, request.user.id)
  response.status(201).json(newBook)
}

// PUT /api/books/:id → editar libro
export async function updateBook(request, response) {
  const id = Number(request.params.id)
  if (!isValidId(id)) {
    return response.status(400).json({ error: 'Id no válido' })
  }

  const result = bookSchema.safeParse(request.body)
  if (result.error) {
    return response.status(400).json({ error: zodErrorMessage(result.error) })
  }

  const updatedBook = await bookModel.updateBook(id, result.data, request.user.id)
  if (!updatedBook) {
    return response.status(404).json({ error: 'Libro no encontrado' })
  }
  response.json(updatedBook)
}

// DELETE /api/books/:id → borrar libro
export async function deleteBook(request, response) {
  const id = Number(request.params.id)
  if (!isValidId(id)) {
    return response.status(400).json({ error: 'Id no válido' })
  }

  const deleted = await bookModel.deleteBook(id, request.user.id)
  if (!deleted) {
    return response.status(404).json({ error: 'Libro no encontrado' })
  }
  response.status(204).end()
}
