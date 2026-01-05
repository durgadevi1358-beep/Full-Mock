// import userModel from "../models/userSchema.js";
// import bcrypt from "bcryptjs"

// import jwt from "jsonwebtoken"

// import validator from "validator"

// const createToken=(id)=>{
//     jwt.sign({id},process.env.JWT_SECRET)
// }

// const register=async(req,res)=>{

// try {
//     const {name,email,password}=req.body;
//     const exists= await userModel.findOne({email})

// if(exists){
//     return res.status(402).json({success:false,message:"user already exist"})
// }

// if(!validator.isEmail(email)){
//     return res.status(402).json({success:false,message:"email is invalid"})
// }

// if(password.length<8){
//     return res.status(402).json({success:false,message:"Password length should be above 8 characters"})
// }

// const salt=await bcrypt.genSalt(10);

// const hashedPassword=await bcrypt.hash(password,salt);

// const newUSer=new userModel({
//     name,email, password:hashedPassword
// })

// const User=await newUSer.save();

// const token=createToken(User._id)

// return res.status(202).json({success:true,token})

// } catch (error) {
//     console.log(error.message);
    
// }

// }


// const login=async(req,res)=>{

//     try {

//         const {email,password}=req.body;

//         const User=await userModel.findOne({email})

//         if(!User){
// return res.status(402).json({success:false,message:"user is not exist"})

//         }

//         const isMatch=bcrypt.compare(password,User.password);

//         if(isMatch){
//             const token=createToken(User._id)
//             return res.status(202).json({success:true,message:token})
//         }else{
//              return res.status(402).json({success:false,message:"password is incorrect"})
//         }

        
//     } catch (error) {
//         console.log(error.message);
        
//     }


// }

// const profile=async(req,res)=>{

//     try {

//         const token=req.headers.authorization;


//         const User=await userModel.findOne({email})

//         if(!User){
// return res.status(402).json({success:false,message:"user is not exist"})

//         }

//         const isMatch=bcrypt.compare(password,User.password);

//         if(isMatch){
//             const token=createToken(User._id)
//             return res.status(202).json({success:true,message:token})
//         }else{
//              return res.status(402).json({success:false,message:"password is incorrect"})
//         }

        
//     } catch (error) {
//         console.log(error.message);
        
//     }


// }



// export {register,login}
