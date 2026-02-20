import {check,validationResult} from "express-validator"

export const validatoRegister=[
check("nombre","Debe insertar un valor en el campor nombre")
    .exists()
    .not().isEmpty(),
check("apellido", "Debes insertar un valor en el campo apellido")
    .exists(),
check("email","Debes insertar un email vallido")
   .exists()
   .isEmail(),
check("age","Debes insertar un email vallido")
   .exists(),
check("password", "Debes insertar un password valido")
  .exists()
  .isLength({min:8}),
(req,res,next)=>{
    try{
     validationResult(req).throw();
     return next()
    }
    catch(error){res.status(404).send(error)
    }
}
]

