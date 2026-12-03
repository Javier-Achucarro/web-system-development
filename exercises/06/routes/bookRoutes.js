import { Router } from 'express'
import { getBooks, getBook, createBook, deleteBook } from '../controllers/bookController.js'

const bookRouter = Router()

bookRouter.get('/', getBooks)
bookRouter.get('/:id', getBook)
bookRouter.post('/', createBook)
bookRouter.delete('/:id', deleteBook)

export default bookRouter
