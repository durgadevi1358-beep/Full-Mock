import USER from "../models/userModels.js"
import expressAsyncHandler from "express-async-handler"
import validator from "validator"
import jwt from "jsonwebtoken"
import transporter from "../config/transporter.js"
import bcrypt from "bcryptjs"
import hmacProcess from "../config/hmacprocess.js"


const register =expressAsyncHandler(async(req,res)=>{

const {name,email,password} =req.body

if(!name || !email || !password){
    return res.status(401).json("All details should be must")
}
if(!validator.isEmail(email)){
return res.status(400).json({success:false,message:"Please enter a valid email"});
}
if(password.length<7){
    return res.status(400).json({success:false,message:"Password must be more than 8 characters"});
}

const  existingUser=await USER.findOne({email})

if(existingUser){
    return res.status(400).json({success:false,message:"User can already exists"});
}

const salt=await bcrypt.genSalt(10);

const hashedPassword=await bcrypt.hash(password,salt)

const user=new USER({name,email,password:hashedPassword})

await user.save();

user.password=undefined;

 return res.status(200).json({success:true,message:"user created successfully", user});

})


const login =expressAsyncHandler(async(req,res)=>{

const {email,password} =req.body

if(!email || !password){
    return res.status(401).json("All details should be must")
}
if(!validator.isEmail(email)){
return res.status(400).json({success:false,message:"Please enter a valid email"});
}
if(password.length<7){
    return res.status(400).json({success:false,message:"Password must be more than 8 characters"});
}

const  existingUser=await USER.findOne({email}).select("+password ")

if(!existingUser){
    return res.status(400).json({success:false,message:"User does not exists"});
}

const isChecked=bcrypt.compare(password,existingUser.password)

if(!isChecked)
{
        return res.status(400).json({success:false,message:"password is invalid"});
}

const token=jwt.sign({userId:existingUser._id,email:existingUser.email,verified:existingUser.verified},process.env.JWT_SECRET,)

   res.cookie("Authorization", "Bearer " + token,{expires:new Date(Date.now() + 8 * 3600000),httpOnly:process.env.NODE_ENV=="production"})

 return res.status(200).json({success:true,message:"user loggedin successfully",token});

});


const signOut=expressAsyncHandler(async(req,res)=>{


   return res.clearCookie("Authorization").status(200).json({success:true,message:"logged out successfully"})

});


const sendVerificationCode=expressAsyncHandler(async(req,res)=>{

    const {email} =req.body;

    if(!email){
        return res.status(401).json("All details should be must")

    }

    if(!validator.isEmail(email)){
return res.status(400).json({success:false,message:"Please enter a valid email"});
}
const  existingUser=await USER.findOne({email})

if(!existingUser){
    return res.status(400).json({success:false,message:"User does not exists"});
}

if(existingUser.verified){
      return res.status(400).json({success:false,message:"User already verified"});
}

const codeValue=Math.ceil(Math.random()*100000).toString();


const info=await transporter.sendMail({
    from:process.env.SENDER_EMAIL,
    to:existingUser.email,
    subject:"Verification code",
    html:"<h1>" +`${codeValue}`+ "</h1>"
})


if(info.accepted[0]===existingUser.email){

    const hashed=await hmacProcess(codeValue,process.env.HMAC_SECRET);
console.log("jhb",hashed);
    existingUser.verificationCode=hashed;
    existingUser.verificationCodeValidation=Date.now()
    await existingUser.save();

    return res.status(200).json({success:true,message:"verification code successfully created"});
}
return res.status(400).json({success:false,message:"something went wrong"});

})


const verifyVerificationCode=expressAsyncHandler(async(req,res)=>{

const {email,providedCode} =req.body;

if(!email || !providedCode){
    return res.status(401).json("All details should be must")
}

if(!validator.isEmail(email)){
return res.status(400).json({success:false,message:"Please enter a valid email"});
}

const codeValue=providedCode.toString()

 const  existingUser=await USER.findOne({email}).select("+verificationCode  +verificationCodeValidation  ")



if(!existingUser){
    return res.status(400).json({success:false,message:"User does not exists"});
}
if(existingUser.verified){
          return res.status(400).json({success:false,message:"User already verified"});
}
    if(!existingUser.verificationCode || !existingUser.verificationCodeValidation){
 return res.status(400).json({success:false,message:"something went wrong"});
    }

    if(Date.now()-existingUser.verificationCodeValidation>5*60*1000){
         return res.status(400).json({success:false,message:"code has been expired"});
    }

    const hashCodedValue=await hmacProcess(codeValue,process.env.HMAC_SECRET)

    if(hashCodedValue==existingUser.verificationCode){
        existingUser.verified=true;
        existingUser.verificationCode=undefined
        existingUser.verificationCodeValidation=undefined;
        await existingUser.save();
        return res.status(200).json({success:true,message:"verified successfully"});
    }

     return res.status(400).json({success:false,message:"user does not verified"});
})


export {register,login,signOut,sendVerificationCode,verifyVerificationCode}