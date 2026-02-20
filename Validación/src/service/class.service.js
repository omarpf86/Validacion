export default class Services{
constructor(dao){
    this.dao=dao
}

async getAll(){
  try{
      return await this.dao.find   ()}
  catch(error){
    throw new Error(error)}
}

async getById(id) {
  try{return await this.dao.getById(id)} 
  catch(error){throw new Error(error)} 
}

async findOne(filter){
    try{return await this.dao.findOne(filter)}
    catch(error){throw new Error(error)}
}

async create(obj){
    try{return await this.dao.create(obj)}
    catch(error){throw new Error(error)}
}

async update(id,obj){
    try{return await this.dao.findByIdAndUpdate(id,obj,{new:true})}
    catch(error){throw new Error(error)}
}

async delete (id){
    try{return await this.dao.findByIdAndDelete(id)}
    catch(error){throw new Error(error)}
}






}