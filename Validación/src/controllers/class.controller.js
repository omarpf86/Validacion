export default class Controllers{
constructor(service)
{this.service=service}

async getAll(req,res,next){
  try{
      return await this.service.getAll()}
  catch(error){
    throw new Error(error)}
}

async getById(req,res,next) {
  try{
    const {id}=req.params;
    return await this.service.getById(id)} 
  catch(error){throw new Error(error)} 
}

async findOne(req,res,next){
    try{
    const {filter}=req.params
    return await this.service.findOne(filter)}
    catch(error){throw new Error(error)}
}

async create(req,res,next){
    try{return await this.service.create(req.body)}
    catch(error){throw new Error(error)}
}

async update(req,res,next){
    try{
    const {id}= req.params
    return await this.service.findByIdAndUpdate(id,req.body,{new:true})}
    catch(error){throw new Error(error)}
}

async delete (req,res,next){
    try{
    const {id}=req.params
    return await this.service.findByIdAndDelete(id)}
    catch(error){throw new Error(error)}
}

}