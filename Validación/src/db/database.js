import mongoose from 'mongoose'
import 'dotenv/config'
import config from '../../config.js'



export const initMongoDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URL) 
        console.log("Conectado a la base de datos de mongo")    
    }
    catch (error) {
        console.log(`Error ${error}`)     
    }
}

