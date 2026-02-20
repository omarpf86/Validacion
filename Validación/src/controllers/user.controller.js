import Controllers from "./class.controller.js"
import { generateToken } from "../middlewares/jwt.js"
import UserService from "../service/user.service.js"
const userService= new UserService()
const visitCounter = {}; 


export default class UserController extends Controllers{
  constructor(){
    super(userService)
  }



async register  (req, res,next) {
    try {
        const {email}= req.body 
        const user= await this.service.findOne({email})
        if(user) res.status(401).json({ msg: 'user exist' })
        const newUser= await this.service.register(req.body) 
        if(newUser) return res.redirect('/api/views/login')       
    }
    catch (error){ throw new Error (error.message)}
}


async loginJwt (req,res,next) {
    try{ 
    const user=await this.service.login(req.body)  
     console.log ("en user.controller.js-loginJwt",user.email )
     console.log ("en user.controller.js-loginJwt",user)
    if(!user)return res.json({msg:'Invalid Credentials'})
    const token=generateToken(user) 
    console.log ("en user.controller.js-loginJwt",token )
     if(!token) return res.status(401).json({msg:"Correo o contraseña incorrecta"})
     res.cookie ('token',token)
    return res.json({msg:"LOGIN Ok",token })  
       
    }
    catch(error){
        next(error)
    }
    
}


async visit  (req, res,next)  {
  try {
    const email = req.user.email;

    if (!visitCounter[email]) {
      visitCounter[email] = 1;
    } else {
      visitCounter[email]++;
    }

    res.json({
      msg: `${email} ha visitado el sitio ${visitCounter[email]} veces`
    });

  } catch (error) {
    throw new Error(error.message);
  }
};

async logout (req, res, next)  {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: false, 
      sameSite: 'lax' 
    });
    res.clearCookie('connect.sid');
    return res.redirect('/api/views/login?message=Sesión cerrada correctamente');
   
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({ msg: 'Error al cerrar sesión' });
  }
};

async modifyUser (req,res,next){
  try{
    const user=req.body
    const userModify= await this.service.modifyUser(user)
    return res.json({user: userModify})
  }
  catch{
    throw new Error(error)
  }
}

async viewUser(req,res,next){
  try{
   const id=req.param
   const userView= await this.service.viewUser(id)
   return res.json({user:userView})
  }
  catch{
    throw new Error(error)
  }
}

}


const userController= new UserController()

export const register=userController.register.bind(userController)
export const loginJwt= userController.loginJwt.bind(userController)
export const visit=userController.visit.bind(userController)
export const logout=userController.logout.bind(userController)
export const modifyUser=userController.modifyUser.bind(userController)
export const viewUser=userController.viewUser.bind(userController)

