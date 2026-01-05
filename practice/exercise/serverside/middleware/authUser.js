
import expressAsyncHandler from "express-async-handler"
import jwt from "jsonwebtoken"

const authMiddleWare=expressAsyncHandler(async (req,res,next) =>{

    let token;

    if(req.headers.client==="not-browser"){
        token=req.headers.authorization
    }
    else{
        token=req.cookies["Authorization"]
    }

    if(!token){
        return res.status(400).json({success:false,message:"unAuthorized"});
    }

    const userToken=token.split(" ")[1]

    const decoded=jwt.verify(userToken,process.env.JWT_SECRET);

    if(!decoded){
         return res.status(400).json({success:false,message:"invalid credentials"});
    }

    req.user=decoded;
    next();

})

export default authMiddleWare




