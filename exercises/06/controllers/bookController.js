// Controladores: qué se hace en cada petición
import bookModel from '../models/bookModel.js'
import { bookSchema } from '../db/bookSchema.js'

// El id tiene que ser un entero positivo que quepa en un "integer" de Postgres.
// Así /books/abc devuelve 400 en vez de un error de la base de datos (500).
const isValidId = (id) => Number.isInteger(id) && id > 0 && id <= 2147483647

export async function getBooks(request, response) {
  const books = await bookModel.getBooks()
  response.json(books)
}

export async function getBook(request, response) {
  const id = Number(request.params.id)
  if (!isValidId(id)) {
    return response.status(400).json({ error: 'malformatted id' })
  }

  const book = await bookModel.getBookById(id)
  if (book) {
    response.json(book)
  } else {
    response.status(404).json({ error: 'book not found' })
  }
}

export async function createBook(request, response) {
  const result = bookSchema.safeParse(request.body)
  if (result.error) {
    return response.status(400).json(result.error.issues)
  }

  const newBook = await bookModel.createBook(result.data)
  response.status(201).json(newBook)
}

export async function deleteBook(request, response) {
  const id = Number(request.params.id)
  if (!isValidId(id)) {
    return response.status(400).json({ error: 'malformatted id' })
  }

  const deleted = await bookModel.deleteBook(id)
  if (deleted) {
    response.status(204).end()
  } else {
    response.status(404).json({ error: 'book not found' })
  }
}
