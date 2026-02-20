import Services from './class.service.js'
import { createHash,isValidPassword } from '../utils.js';
import factory from '../persistencia/daos/factory.js';
const{ userDao }=factory
import UserRepository from '../persistencia/repository/user.repository.js';
const userRepository=new UserRepository()




export default class UserService  extends Services {
    constructor(){
        super(userDao)
    }
   
   async register  (userData) {
    try {const {email,password}=userData
        const user = await this.dao.findOne ({email})
        if (!user) {
            if(userData.email===process.env.EMAIL_ADMIN && userData.password===process.env.PASSWORD_ADMIN ){
              const userAdmin= await userDao.register({...userData, password:createHash(password),role: Admin}) 
              return userAdmin
            }else {
                   const newUser = await  userDao.register ({...userData, password:createHash(password)}) 
                   return newUser
            }
        }
        else return null   
    }
    catch (error) {
        throw new Error(error);
    }
}   

async login (userData)  {
    try {
        console.log ("en user.servicejs", "okok")
        const{email,password}=userData
        const user = await userDao.model.findOne({email})
        console.log("user.service.js", user)
        if(!user) return null
        console.log("Verificando password con:", password, user.password);
        const passwordVerifid=  isValidPassword (password,user)
        if(!passwordVerifid) return null
        console.log("user.service.js", passwordVerifid)
        console.log("user.service.js", email)
        const userLogin = await userDao.login(email,password)
        return userLogin
    }
    catch (error) {
        throw new Error(error)
    }
}

async modifyUser (user){
    try{
      const userModify= await userRepository.modifyUser(user)
      return userModify
    }
    catch(error){
     throw new Error(error)
    }
}

async viewUser(id){
    try{
        const userView= await userRepository.viewUser(id)
        return userView
    }
    catch(error){
        throw new Error(error)
    }
}

}







export const login = async (userData) => {
    try {
        const{email,password}=userData
        const user = await userDao.model.findOne({email})
        if(!user) return null
        const passwordVerifid= await isValidPassword (password,user)
        if(!passwordVerifid) return null
        const userLogin = await userDao.login(email,password)
        return userLogin
    }
    catch (error) {
        throw new Error(error)
    }
}





