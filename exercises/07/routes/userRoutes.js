import { Router } from 'express'
import { signUp, login, getProfile } from '../controllers/userController.js'
import tokenValidator from '../middlewares/tokenValidator.js'

const userRouter = Router()

userRouter.post('/signup', signUp)
userRouter.post('/login', login)
userRouter.get('/profile', tokenValidator, getProfile)

export default userRouter
