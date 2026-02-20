import MongoDao from "./mongo.daos.js";
import { UserModel } from "../../../models/user.model.js";

export default class UserDaoMongoDB extends MongoDao{
    constructor(){
        super(UserModel)
    }

    

    async register(user) {
        try {
            const { email } = user
            const existUser = await this.model.findOne({ email })
            if (!existUser) return await this.model.create(user)
            else return null
        }
        catch (error) {
            throw new Error(error.message)
        }
    }

    async login(email,password) {
        try {
            console.log("user.dao.js", email)
            const userRegister = await this.model.findOne({ email }) //porque no va la llave?
            if (userRegister) {   
                return userRegister
            }
            else return null
        }
        catch (error) {
            throw new Error(error.message)
        }  
    }
   

}

