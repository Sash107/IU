'use client'
import React from "react";
import { useState,useEffect } from "react";
import axios from "axios";
function create_post(){
    const [images,setImages]=useState([]);
    const [description,setDescription]=useState([])
    const [caption,setCaption]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        const myform=new FormData();
        for(let i=0;i<images.length;i++){
            myform.append("gallery",images[i]);
            myform.append("description",description[i]);
        }
        myform.append("caption",caption);
        axios.post("http://localhost:3000/create-post",myform)
        .then((res)=>{
            alert("Post Created Successfully");
            setImages([]);
            setDescription([]);
            setCaption("");
            console.log(res);
        }).catch((err)=>{
            console.log(err);
        })
    }
    return(
        <div className="w-full p-4 border-2 border-amber-900 flex flex-col items-center">
            <h1 className="text-2xl font-bold">Create Post</h1>
            <form className="p-2 border-2 w-fit items-center px-3 flex flex-col gap-3" onSubmit={handleSubmit}>
                <label className="p-2 border-2 w-[320px]">
                    Select Images
                    <input type="file" multiple className="hidden" onChange={(e)=>{
                        setImages([...images, ...Array.from(e.target.files)]);
                        setDescription([...description,...new Array(e.target.files.length).fill("")])
                    }}/>
                </label>
                {
                    images.length>0?(
                        <div className="p-2 border-2 flex flex-col bg-gray-300 gap-2">
                            {
                                images.map((image,idx)=>{
                                    return(
                                        <div className="grid grid-cols-[auto_1fr_2fr] gap-4 items-center">
                                            <img src={URL.createObjectURL(image)} className="h-[80px] w-[80px] object-contain border" />
                                            <p>{image.name}</p>
                                            <textarea rows={2} className="bg-amber-400 border p-1 focus:border-2 focus:outline-none resize-none" placeholder="Enter description for this image" onChange={(e)=>{
                                                const newDescription=[...description];
                                                newDescription[idx]=e.target.value;
                                                setDescription(newDescription);
                                            }}></textarea>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ):(null)
                }
                <textarea className="w-[320px] p-2 border-2 focus:border-3 focus:outline-none resize-none overflow-hidden" placeholder="Enter Caption" value={caption} onChange={(e)=>{
                    setCaption(e.target.value);
                    }} onInput={(e)=>{
                        e.target.style.height="auto";
                        e.target.style.height=e.target.scrollHeight+"px";
                    }}>
                </textarea>
                <button type="submit" className="bg-green-500 p-3 px-7 rounded-3xl ">
                    Submit
                </button>
            </form>
        </div>
    )
}
export default create_post;
