import express from 'express'

const app = express()

// Middleware para parsear cuerpos de peticiones JSON
app.use(express.json())

// Middleware para servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'))

// Middleware para registrar información básica de las peticiones (logger)
const requestLogger = (request, response, next) => {
  console.log('Method:', request.method)
  console.log('Path:  ', request.path)
  console.log('Body:  ', request.body)
  console.log('---')
  next()
}

app.use(requestLogger)

// Datos iniciales en memoria
let books = [
  {
    id: '1',
    title: 'Clean Code',
    author: 'Robert C. Martin'
  },
  {
    id: '2',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt and David Thomas'
  },
  {
    id: '3',
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford'
  }
]

// Generador de IDs consecutivos basados en el ID máximo actual
const generateId = () => {
  const maxId = books.length > 0
    ? Math.max(...books.map(b => Number(b.id)))
    : 0
  return String(maxId + 1)
}

// GET /books - Devuelve la lista completa de libros
app.get('/books', (request, response) => {
  response.json(books)
})

// GET /books/:id - Devuelve un libro por su ID o error 404 si no existe
app.get('/books/:id', (request, response) => {
  const id = request.params.id
  const book = books.find(b => b.id === id)

  if (book) {
    response.json(book)
  } else {
    response.status(404).json({ error: 'book not found' })
  }
})

// POST /books - Crea un nuevo libro (requiere title y author)
app.post('/books', (request, response) => {
  const body = request.body

  if (!body.title || !body.author) {
    return response.status(400).json({ error: 'title or author missing' })
  }

  const newBook = {
    id: generateId(),
    title: body.title,
    author: body.author
  }

  books = books.concat(newBook)
  response.status(201).json(newBook)
})

// DELETE /books/:id - Elimina un libro por su ID o error 404 si no existe
app.delete('/books/:id', (request, response) => {
  const id = request.params.id
  const book = books.find(b => b.id === id)

  if (!book) {
    return response.status(404).json({ error: 'book not found' })
  }

  books = books.filter(b => b.id !== id)
  response.status(204).end()
})

// Middleware para capturar rutas no definidas (unknown endpoint)
const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

// Puerto configurado por variable de entorno o por defecto 3000
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
