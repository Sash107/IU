const mongoose=require("mongoose");

const postSchema=new mongoose.Schema({
    images:[
        {
            imageUrl:String,
            description:{type:String,default:""}
        }
    ],
    caption:String
})

const postModel=mongoose.model("AllPosts",postSchema);

module.exports=postModel;