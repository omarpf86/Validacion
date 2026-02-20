import {Router} from "express"
import userRouter from './user.router.js'
import viewRouter from  './view.router.js'

export default class MainRouter {
    constructor(){
        this.router=Router();
        this.init()
    }


init(){
    this.router.use('/users',userRouter)
    this.router.use('/views',viewRouter)
}

getRouter(){
    return this.router
}



}