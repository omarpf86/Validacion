import UserDaoMongoDB from './mongo/user.daos.js'
import { initMongoDB } from '../../db/database.js';


let userDao= null;

let persistence=process.argv[3]

switch(persistence){
case 'fs':
   // userDao= new UserDaoFs('./src/daos/filesystem/users.json') 
   break
case 'mongo':
    initMongoDB()
    userDao= new UserDaoMongoDB()
    break
case 'SQL':
    //userDao= new UserDaoSQL()
default:
// userDao= new UserDaoFs('./src/daos/filesystem/users.json')
    break

}

export default {userDao}