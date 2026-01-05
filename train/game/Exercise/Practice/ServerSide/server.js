import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/mongoose.js";
import bodyParser from "body-parser";
import Api from "./models/apiSchema.js";
import cookieParser from "cookie-parser";

import { v4 as uuidv4 } from 'uuid';
import router from "./routes/userRouters.js";
import postRouter from "./routes/postRouters.js";

uuidv4();

const app = express();
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}))
connectDB();
const port = process.env.PORT || 5000;

// app.get("/", (req, res) => {
//   console.log("Hello world");
// res.json("hello world")
//   res.status(200).json({ success: true, message: "Hello world hii" });
// });

// app.get("/user/:username",(req,res)=>{
//     const user=req.params.username
//     res.send(`Welcome ${user}`)
// })

// app.get("/identity/:id",(req,res)=>{
//     const id=req.params.id
//     res.send(`note: ${id}`)
// })


// app.get("/search",(req,res)=>{
//     const keyword=req.query.keyword
//     res.send(`note: ${keyword}`)
// })

// let data=[]



// app.post("/user",(req,res)=>{

//     const {email,password}=req.body;

//     data.push({id:uuidv4(),email,password});

//     res.status(200).json({success:true,message:data});

// })

// app.get("/user",(req,res)=>{
//     // res.send("hii")
// res.status(200).json({success:true,message:data})

// })


// app.get("/user/:id",(req,res)=>{

//     const id=req.params.id;

//     console.log(id);
    
//    const getUser=data.filter((itrm)=>
    
// {   
//     console.log(itrm.id ==id);
    
//     return  itrm.id==id})

//     res.status(200).json({success:true,message:getUser})

// })

// app.put("/user/:id",(req,res)=>{

//     const id=req.params.id;
//     const {email}= req.body;
//    let getUser=data.filter((itrm)=>
//     {    
//     return  itrm.id==id})   
//     getUser.email=email;
      
//    res.status(200).json({success:true,message:getUser})

// })


// app.delete("/user/:id",(req,res)=>{

//     const id=req.params.id;
//     console.log(data);
//   data=data.filter((itrm)=>
//     {    
//     return  itrm.id!=id})   
   
//       console.log(data);
      
//    res.status(200).json({success:true,message:data})

// })


app.use("/api",router)

app.use("/api/posts",postRouter)

app.get("/item",async(req,res)=>{

const task=await Api.find()

res.status(200).json({success:true,message:task})

})


app.post("/item",async(req,res)=>{

    const task=Api(req.body);
    
    await task.save()

res.status(200).json({success:true,message:task})

})


app.get("/item/:id",async(req,res)=>{

    const {id}=req.params

const task=await Api.findOne({_id:id})

res.status(200).json({success:true,message:task})

})


app.put("/item/:id",async(req,res)=>{

const {id}=req.params;
   
const task =await Api.findByIdAndUpdate({_id:id},req.body)

res.status(200).json({success:true,message:task})

})

app.delete("/item/:id",async(req,res)=>{

    const {id}=req.params;

    const task=await Api.findByIdAndDelete({_id:id});


res.status(200).json({success:true,message:task})

})









app.listen(port, () => {
  console.log("server in running on :", port);
});





