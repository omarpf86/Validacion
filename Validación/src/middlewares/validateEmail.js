export const validateEmail=(req,res,next)=>{
    const {email}=req.body
    const emailRegex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if(!email || !email.trim().match(emailRegex)){return res.status(404).json({msg:"Correo invalido"})}
    next()
}