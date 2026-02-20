import factory from "../daos/factory.js";
const {userDao}=factory
import UserReqDto from "../dtos/user.req.dto.js";
import UserResDto from "../dtos/user.res.dto.js";

export default class UserRepository {
    constructor(userDao){
        this.dao=userDao

    }

  async modifyUser(user){
    try{
        const userModify= new UserReqDto(user)
        return await this.dao.create(userModify)

    }
    catch(error){throw new Error(error)}
  }  

  async viewUser(id){
    try{ 
      const user= await this.dao.getById(id)
      const userView= new UserResDto(user)
      return userView 
    }catch(error){
       throw new Error(error)
    }
  }
}