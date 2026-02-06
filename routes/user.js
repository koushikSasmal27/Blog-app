const {Router}=require('express')
const user=require("../models/user")
const router=Router();

router.get("/signup",(req,res)=>{
        res.render('signup')
})
router.get("/signin",(req,res)=>{
        res.render('signin')
})
router.post('/signup',async (req,res)=>{
    const {fullName,email,password}=req.body;
    await user.create({fullName,email,password});
    res.redirect('/');
})
router.post('/signin',async (req,res)=>{
    const {email,password}=req.body;

    try {
        const token=await user.verify(email,password);
    res.cookie('token',token).redirect('/');
    } catch (error) {
        res.render('signin',{error:"email or password is not valid"})
    }
    
})  
router.get('/logout',(req,res)=>{
    res.clearCookie('token').redirect('/');
})
module.exports=router;