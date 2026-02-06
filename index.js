const express=require("express");
require('dotenv').config()
const {connect}=require("mongoose")
const cookieParser = require('cookie-parser')
const userRoute=require("./routes/user")
const blogRoute=require("./routes/blog")
const {Blog}=require("./models/Blog.js")
const {chekForAuthentication}=require('./middelware/Authentication')
const path=require("path");
const app=express();
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())
app.use(chekForAuthentication("token"))
app.use(express.static(path.resolve('./public')))
app.set("view engine","ejs");
app.set("views",path.resolve("./views"))
connect(process.env.MONGO_URL).then(()=>{
    console.log("mongo connected")
})
app.get('/',async (req,res)=>{
    const allBlogs=await Blog.find({}).sort({'createdAt':-1});
    res.render("home",{user:req.user,blogs:allBlogs});
})
app.use('/user',userRoute);
app.use('/blog',blogRoute);




app.listen(process.env.PORT,()=>console.log("server is running at 8000"))