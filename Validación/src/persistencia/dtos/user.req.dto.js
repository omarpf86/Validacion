export default class UserReqDto{
    constructor(user){
        this.nombre=user.nombre,
        this.apellido=user.apellido,
        this.email=user.email,
        this.age=user.age,
        this.password=user.password,
        this.role=user.role || "user1"
    }
}