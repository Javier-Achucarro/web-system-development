// Esquemas Zod para validar los datos de usuario
import { z } from 'zod'

// Registro: usuario, email y contraseña segura
export const registerSchema = z.object({
  username: z.string('El usuario es obligatorio').trim()
    .min(3, 'El usuario debe tener al menos 3 caracteres')
    .max(30, 'El usuario no puede tener más de 30 caracteres'),
  email: z.string('El email es obligatorio').trim().email('El email no es válido'),
  password: z.string('La contraseña es obligatoria')
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(72, 'La contraseña no puede tener más de 72 caracteres')
    .regex(/[A-Z]/, 'La contraseña debe tener al menos una mayúscula')
    .regex(/[a-z]/, 'La contraseña debe tener al menos una minúscula')
    .regex(/[0-9]/, 'La contraseña debe tener al menos un número')
}, 'Faltan los datos del usuario')

// Login: solo comprobamos que lleguen los dos campos
export const loginSchema = z.object({
  username: z.string('El usuario es obligatorio').min(1, 'El usuario es obligatorio'),
  password: z.string('La contraseña es obligatoria').min(1, 'La contraseña es obligatoria')
}, 'Faltan el usuario y la contraseña')
