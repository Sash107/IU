const express=require("express");
const multer =require("multer");
const postModel=require("./models/postModel");
const uploadImage=require("./services/uploadPhoto.service");
const cors=require("cors");
const app= express();

const upload=multer({storage:multer.memoryStorage()});
app.use(express.json());
app.use(cors());

app.post("/create-post",upload.array("gallery",6),async (req,res)=>{
    const gallery=[];
    const descriptions = Array.isArray(req.body.description)?req.body.description:[req.body.description];
    for(let i=0;i<req.files.length;i++){
        const response= await uploadImage(req.files[i]);
        gallery.push({
            imageUrl:response.url,
            description:descriptions[i]
        });
    }
    postModel.create({
        images:gallery,
        caption:req.body.caption
    });
    return res.status(201).send("posts created successfully");
})
module.exports=app;
