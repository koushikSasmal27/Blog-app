const {Router}=require('express')
const {Blog}=require("../models/Blog.js")
const {Comment}=require("../models/comments.js")
const multer  = require('multer')
const path=require('path');
const route=Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads`))
  },
  filename: function (req, file, cb) {
    const fileName=`${Date.now()}-${file.originalname}`
    cb(null,fileName)
  }
})
const upload = multer({ storage: storage })
route.get('/add-new',(req,res)=>{
    return res.render('Addblog',{user:req.user});
})
route.get('/:id',async (req,res)=>{
const blog=await Blog.findById(req.params.id).populate('createdBy');
const comment=await Comment.find({blogId:req.params.id}).populate('createdBy');
console.log(blog);
return res.render('blog',{user:req.user,blog:blog,comment})
})
route.post('/',upload.single('coverImg'),async (req,res)=>{
    const {title,body}=req.body;
    const blog=await Blog.create({title,body,createdBy:req.user._id,coverImgUrl:`uploads/${req.file.filename}`});
    return res.redirect(`/blog/${blog._id}`);
})

route.post('/comment/:blogId',async(req,res)=>{
  const newcomment=await Comment.create({
    createdBy:req.user._id,
    content:req.body.content,
    blogId:req.params.blogId,
  })
  return res.redirect(`/blog/${req.params.blogId}`)
})
module.exports=route;