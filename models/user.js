const {Schema,model}=require("mongoose");
const {createHmac,randomBytes} = require('crypto');
const {generateJWTtoken}=require('../services/Authentication')
const userSchema=new Schema({
    fullName:{type:String,require:true},
    email:{type:String,require:true,unique:true},
    salt:{type:String},
    password:{type:String,require:true},
    profileImgUrl:{type:String,default:"/images/img-av.png"},
    role:{type:String,enum:["USER","ADMIN"],default:"USER"}
})
userSchema.pre('save',function(next)
{
    const user=this;

    if(!user.isModified("password")) return;
    const salt=randomBytes(16).toString("hex")   //randomBytes(16) → returns a Buffer of 16 random bytes.
    const hash=createHmac('sha256',salt).update(user.password).digest("hex");
    this.salt=salt;
    this.password=hash;
    next();
})
userSchema.statics.verify=async function(email,loginPassword)
{
    const user=await this.findOne({email});
    if(!user) throw new Error('user not exist');
    const salt=user.salt;
    const signUPpassword=user.password;
    const hash=createHmac('sha256',salt).update(loginPassword).digest("hex");
    if(signUPpassword!==hash) throw new Error('Wrong password');

    const token=generateJWTtoken(user);
    return token;

}
const User=model("user",userSchema);
module.exports=User;