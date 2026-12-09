// Modelo de libros: consultas a la tabla books
// Todas filtran por user_id para que cada usuario solo vea y toque sus libros
import pool from '../db/pool.js'

// Todos los libros del usuario (los más nuevos primero)
async function getBooksByUser(userId) {
  const result = await pool.query(
    'SELECT * FROM books WHERE user_id = $1 ORDER BY created_at DESC, id DESC',
    [userId]
  )
  return result.rows
}

// Un libro concreto del usuario (null si no existe o es de otro)
async function getBookById(id, userId) {
  const result = await pool.query(
    'SELECT * FROM books WHERE id = $1 AND user_id = $2',
    [id, userId]
  )
  return result.rows[0] || null
}

// Crear libro
async function createBook(book, userId) {
  const result = await pool.query(
    `INSERT INTO books (title, author, year, status, rating, user_id)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [book.title, book.author, book.year, book.status, book.rating ?? null, userId]
  )
  return result.rows[0]
}

// Actualizar libro (null si no existe o es de otro)
async function updateBook(id, book, userId) {
  const result = await pool.query(
    `UPDATE books SET title = $1, author = $2, year = $3, status = $4, rating = $5
     WHERE id = $6 AND user_id = $7 RETURNING *`,
    [book.title, book.author, book.year, book.status, book.rating ?? null, id, userId]
  )
  return result.rows[0] || null
}

// Borrar libro: devuelve true si se ha borrado algo
async function deleteBook(id, userId) {
  const result = await pool.query(
    'DELETE FROM books WHERE id = $1 AND user_id = $2',
    [id, userId]
  )
  return result.rowCount > 0
}

export default { getBooksByUser, getBookById, createBook, updateBook, deleteBook }
