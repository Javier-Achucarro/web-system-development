#! /usr/bin/env node
// Crea la tabla books e inserta unos libros de ejemplo (npm run seed)
import pool from './pool.js'

const SQL = `
DROP TABLE IF EXISTS books;

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title text NOT NULL,
  author text NOT NULL,
  year integer NOT NULL
);

INSERT INTO books (title, author, year)
VALUES
  ('Clean Code', 'Robert C. Martin', 2008),
  ('The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 1999),
  ('JavaScript: The Good Parts', 'Douglas Crockford', 2008);
`

async function main() {
  console.log('seeding...')
  await pool.query(SQL)
  await pool.end()
  console.log('done')
}

main()
