import express from 'express'
import { getBooks, getBook, createBook, deleteBook } from './src/controllers/booksController.js'
import requestLogger from './src/middlewares/requestLogger.js'
import unknownEndpoint from './src/middlewares/unknownEndpoint.js'

const app = express()

app.use(express.json())
app.use(express.static('public'))
app.use(requestLogger)

app.get('/books', getBooks)
app.get('/books/:id', getBook)
app.post('/books', createBook)
app.delete('/books/:id', deleteBook)

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
