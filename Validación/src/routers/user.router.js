import { Router } from "express"
const router = Router()

import { register,loginJwt,visit, logout, modifyUser,viewUser} from '../controllers/user.controller.js'
import {validateEmail} from '../middlewares/validateEmail.js'
import { validatoRegister } from "../middlewares/validator/user.validator.js"
import passport from "passport"


router.post('/register',[validatoRegister], register) 

router.post('/login',validateEmail,loginJwt)    

router.get('/logout', logout)

router.post('/registerdto',modifyUser)

router.get('/:id',viewUser)

router.get('/secret-endpoint',passport.authenticate('jwtCookies',{ session: false }), visit)


router.all('*',(req,res)=>{res.send('ruta inexistente')})

export default router

