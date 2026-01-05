import express from "express";
import cors from "cors"
import bodyParser from "body-parser";
import validator from "validator"
import dotenv from "dotenv"

const app=express();
dotenv.config();

let data=[{id:1,name:"Durga",email:"durgadevi@gmail.com"}]

app.use(cors())
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const port=process.env.PORT || 3030

app.get("/",(req,res)=>{
    res.status(200).json("Hello World")
})

app.get("/users",(req,res)=>{ 
    const userData=data
 console.log(userData);
    if(userData.length===0 || !userData){
        return res.status(400).json({success:false,message:"no data found"})
    }
res.status(200).json({success:true,message:userData})

})

app.post("/users",(req,res)=>{

    const {name,email}=req.body;

    if(!name || !email)
{
 return res.status(400).json({success:false,message:"all details are required"})
}

if(!validator.isEmail(email)){
     return res.status(400).json({success:false,message:"invalid email address"})
}

data.push({id:data.length+1,name,email})
  
res.status(200).json(data)

})

app.listen(port,()=>{
    console.log("Server is running on : ", port);
    
})

















