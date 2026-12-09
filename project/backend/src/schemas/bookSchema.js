// Esquema Zod para validar un libro (crear y editar)
import { z } from 'zod'

export const bookSchema = z.object({
  title: z.string('El título es obligatorio').trim()
    .min(1, 'El título es obligatorio')
    .max(255, 'El título es demasiado largo'),
  author: z.string('El autor es obligatorio').trim()
    .min(1, 'El autor es obligatorio')
    .max(255, 'El autor es demasiado largo'),
  year: z.number('El año debe ser un número')
    .int('El año debe ser un número entero')
    .min(0, 'El año no es válido')
    .max(9999, 'El año no es válido'),
  // Solo se permiten estos tres estados (igual que el CHECK de la tabla)
  status: z.enum(['pendiente', 'leyendo', 'leido'], 'El estado no es válido'),
  // Valoración opcional de 1 a 5
  rating: z.number('La valoración debe ser un número')
    .int('La valoración debe ser de 1 a 5')
    .min(1, 'La valoración debe ser de 1 a 5')
    .max(5, 'La valoración debe ser de 1 a 5')
    .nullable()
    .optional()
}, 'Faltan los datos del libro')
