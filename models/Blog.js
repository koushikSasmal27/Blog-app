const {Schema,model}=require("mongoose");
const blogShema=new Schema({
    title:{type:String,required:true},
    body:{type:String,required:true},
    coverImgUrl:{type:String},
    createdBy:{type:Schema.Types.ObjectId,ref:"user"}
},{timestamps:true});


const Blog=model('blog',blogShema);

module.exports={Blog};