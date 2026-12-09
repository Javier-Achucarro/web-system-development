// Rutas de libros (todas protegidas con token)
import { Router } from 'express'
import requireAuth from '../middlewares/requireAuth.js'
import {
  getBooks, getBook, createBook, updateBook, deleteBook
} from '../controllers/bookController.js'

const bookRouter = Router()

// El middleware se ejecuta antes de cualquier ruta de este router
bookRouter.use(requireAuth)

bookRouter.get('/', getBooks)
bookRouter.get('/:id', getBook)
bookRouter.post('/', createBook)
bookRouter.put('/:id', updateBook)
bookRouter.delete('/:id', deleteBook)

export default bookRouter
