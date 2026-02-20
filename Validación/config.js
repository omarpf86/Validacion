import dotenv from "dotenv"

const ENV= process.argv[2]

dotenv.config({path: ENV==='prod' ? './.env.prod': './.env.dev'})

console.log(process.env.SECRET_KEY)
export default {
    NODE_ENV: ENV,
    MONGO_URL:process.env.MONGO_URL,
    PORT:process.env.PORT,
    SECRET_KEY:process.env.SECRET_KEY,
    //PERSISTENCE:process.env.PERSISTENCE
}



