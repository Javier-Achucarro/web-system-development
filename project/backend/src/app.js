// Configuración de la aplicación Express: middlewares y rutas
import express from 'express'
import cors from 'cors'
import userRouter from './routes/userRoutes.js'
import bookRouter from './routes/bookRoutes.js'
import requestLogger from './middlewares/requestLogger.js'
import unknownEndpoint from './middlewares/unknownEndpoint.js'
import errorHandler from './middlewares/errorHandler.js'

const app = express()

// CORS: solo se aceptan peticiones desde el frontend
app.use(cors({ origin: process.env.FRONTEND_URL }))
// Convierte el body JSON en request.body
app.use(express.json())
app.use(requestLogger)

// Rutas de la API
app.use('/api/users', userRouter)
app.use('/api/books', bookRouter)

// Siempre al final: rutas desconocidas y errores
app.use(unknownEndpoint)
app.use(errorHandler)

export default app
