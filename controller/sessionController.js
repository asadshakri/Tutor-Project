const express=require('express');
const { v4 } =require('uuid');
const LiveSession=require('../models/liveSession');
require("dotenv").config();
const path=require('path');

const createSession=async(req,res)=>{
    try{
   const type=req.body.type;
   const unique_id=v4();
   const userurl=`${process.env.PROTOCOL}://${process.env.HOST}:${process.env.PORT}/session/join/${unique_id}`;
   
   const newSession=await LiveSession.create({
    type,
    unique_id,
    userurl
   });
     
   res.status(201).json({
    message:"Live Session Created Successfully",
    userurl:newSession.userurl
   })
   return;

    }

    catch(err)
    {
        console.error("Error creating live session:",err);
        res.status(500).json({
            message:"Internal Server Error"
        });
        return;
    }
}

const studentSession=async(req,res)=>{
    try{
        const unique_id=req.params.unique_id;
        const session=await LiveSession.findOne({where:{unique_id}});
        if(!session)
        {
            res.send("<h1>Invalid Session Link</h1>");
            return;
        } 
           res.sendFile(path.join(__dirname,'..','view','session.html'));
           return;
        }
        catch(err)
        {
            console.error("Error fetching session:",err);
            res.status(500).json({
                message:"Internal Server Error"
            });
            return;
        }

    }

module.exports={
    createSession,
    studentSession
}

