import passport from "passport"
import{ExtractJwt,Strategy as jwtStrategy} from "passport-jwt"
import UserService from "../service/user.service.js"
const userService= new UserService ()
import config from  '../../config.js'



/*------------------------------------Por cookie  ---------------------------------------*/ 
const cookieExtractor=(req)=>{
    return req.cookies.token;
}

const strategyConfigCookies={
 jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
 secretOrKey: config.SECRET_KEY
}

const verifyToken = async(jwt_payload,done)=>{
    const user=await userService.getById(jwt_payload.userId)
    if(!user) return done (null,false)
    return done (null,user)
}

passport.use('jwtCookies',new jwtStrategy(strategyConfigCookies,verifyToken))
