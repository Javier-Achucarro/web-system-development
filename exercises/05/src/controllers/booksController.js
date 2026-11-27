// Controladores: qué se hace en cada petición (leer datos y responder).
import { getAll, findById, add, remove } from '../data/books.js'

export const getBooks = (request, response) => {
  response.json(getAll())
}

export const getBook = (request, response) => {
  const book = findById(request.params.id)

  if (book) {
    response.json(book)
  } else {
    response.status(404).json({ error: 'book not found' })
  }
}

export const createBook = (request, response) => {
  const body = request.body || {}

  if (!body.title || !body.author) {
    return response.status(400).json({ error: 'title or author missing' })
  }

  const newBook = add(body.title, body.author)
  response.status(201).json(newBook)
}

export const deleteBook = (request, response) => {
  const id = request.params.id

  if (!findById(id)) {
    return response.status(404).json({ error: 'book not found' })
  }

  remove(id)
  response.status(204).end()
}
