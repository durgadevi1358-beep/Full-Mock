
import userSchema from "../models/userSchema.js"

import validator from "validator"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
const createToken=(id)=>{
return jwt.sign({id},process.env.JWT_SECRET)
}

const register=async(req,res)=>{

    try {
        
        const {name,email,password} = req.body

        let check=await userSchema.findOne({email})

        if(check){
          return  res.status(400).json("user already exists")
        }  
        if(!validator.isEmail(email)){
             return  res.status(400).json("please enter valid email")
        }  
        if(password.length<8){
             return  res.status(400).json("please enter a strong password")
        }

        const salt=await bcrypt.genSalt(10);
        const hashPassword=await bcrypt.hash(password,salt)

         const newUser=new userSchema({name,email,password:hashPassword})
        const user=await newUser.save();
        const token=createToken(user._id)

        res.status(202).json({success:true,token})

    } catch (error) {
        console.log(error.message);
        res.status(500).json("something went wrong")
        
    }

}

const login=async(req,res)=>{
 
    try{
    const {email,password}=req.body;
    const user=await userSchema.findOne({email})

    if(!user){
         return  res.status(400).json("user not exists")
    }

    const isMatch=await bcrypt.compare(password,user.password);

    if(isMatch){
        const token=createToken(user._id); 
        res.status(202).json({success:true,token})
    }
    else{
        
        res.status(402).json({success:false,message:"invalid credentials"})
    }}
    catch(error){
        console.log(error);
        res.status(500).json("something went wrong")
    }
}

export {login,register}

