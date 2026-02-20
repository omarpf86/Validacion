import express from 'express'
import cookieParser from 'cookie-parser'
import handlebars from 'express-handlebars'

import { initMongoDB } from './db/database.js'
import MainRouter from './routers/index.js'
const mainRouter=new MainRouter()


import {_dirname} from './utils.js'
import config from '../config.js'
import passport from 'passport'     
import { errorHandler } from './middlewares/errorHandler.js';
import './passport/jwt-strategy.js'


const app= express()

app.use(express.json());
app.use (express.urlencoded({extended:true}))
app.use(cookieParser());


app.use(passport.initialize()); 


app.use(express.static(`${_dirname}/public`))

app.engine('handlebars', handlebars.engine())
app.set('views', `${_dirname}/views`)
app.set ('view engine', 'handlebars')



app.use ('/api',mainRouter.getRouter())

app.use(errorHandler);


const PORT =config.PORT || 8080

app.listen(PORT,()=>console.log (`Server ok PORT: ${PORT}`))

