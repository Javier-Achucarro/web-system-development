// "Base de datos" en memoria: el array y las funciones que lo leen y modifican.
// Las variables importadas no se pueden reasignar desde otro archivo,
// por eso los cambios en `books` se hacen aquí dentro.

let books = [
  { id: '1', title: 'Clean Code', author: 'Robert C. Martin' },
  { id: '2', title: 'The Pragmatic Programmer', author: 'Andrew Hunt and David Thomas' },
  { id: '3', title: 'JavaScript: The Good Parts', author: 'Douglas Crockford' }
]

const generateId = () => {
  const maxId = books.length > 0
    ? Math.max(...books.map(b => Number(b.id)))
    : 0
  return String(maxId + 1)
}

export const getAll = () => books

export const findById = (id) => books.find(b => b.id === id)

export const add = (title, author) => {
  const newBook = { id: generateId(), title, author }
  books = books.concat(newBook)
  return newBook
}

export const remove = (id) => {
  books = books.filter(b => b.id !== id)
}
