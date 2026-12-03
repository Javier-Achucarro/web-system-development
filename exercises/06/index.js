import express from 'express'
import bookRouter from './routes/bookRoutes.js'
import requestLogger from './middlewares/requestLogger.js'
import unknownEndpoint from './middlewares/unknownEndpoint.js'
import errorHandler from './middlewares/errorHandler.js'

const app = express()

app.use(express.json())
app.use(requestLogger)

app.use('/books', bookRouter)

app.use(unknownEndpoint)
app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
