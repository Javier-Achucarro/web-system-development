#! /usr/bin/env node
// Script de inicialización (npm run seed): crea las tablas y mete datos de ejemplo
import bcrypt from 'bcrypt'
import pool from './pool.js'

// Esquema de la base de datos: users 1 ── N books
const SCHEMA = `
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username varchar(30) NOT NULL UNIQUE,
  email varchar(255) NOT NULL,
  password varchar(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title varchar(255) NOT NULL,
  author varchar(255) NOT NULL,
  year integer NOT NULL CHECK (year BETWEEN 0 AND 9999),
  status varchar(10) NOT NULL DEFAULT 'pendiente'
    CHECK (status IN ('pendiente', 'leyendo', 'leido')),
  rating integer CHECK (rating BETWEEN 1 AND 5),
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`

const BOOKS = `
INSERT INTO books (title, author, year, status, rating, user_id)
VALUES
  ('Clean Code', 'Robert C. Martin', 2008, 'leido', 4, 1),
  ('The Pragmatic Programmer', 'Andrew Hunt y David Thomas', 1999, 'leyendo', NULL, 1),
  ('Eloquent JavaScript', 'Marijn Haverbeke', 2018, 'pendiente', NULL, 1),
  ('Cien años de soledad', 'Gabriel García Márquez', 1967, 'leido', 5, 2),
  ('El Quijote', 'Miguel de Cervantes', 1605, 'pendiente', NULL, 2);
`

async function main() {
  console.log('seeding...')
  await pool.query(SCHEMA)

  // Las contraseñas también se guardan hasheadas en los datos de ejemplo
  const passwordHash = await bcrypt.hash('Password123', 10)
  await pool.query(
    'INSERT INTO users (username, email, password) VALUES ($1, $2, $3), ($4, $5, $3)',
    ['alice', 'alice@example.com', passwordHash, 'bob', 'bob@example.com']
  )

  await pool.query(BOOKS)
  await pool.end()
  console.log('done')
}

main()
