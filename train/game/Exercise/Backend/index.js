// Create an API with these routes:

// POST /notes → Accept title, content and save to MongoDB.

// GET /notes → Return all notes.


import express from "express"
import router from "./routes/productRoutes.js"

import connectionDB from "./config/mongoose.js"
const app=express();

app.use(express.json())

const port=process.env.PORT || 5000;

connectionDB()

app.get("/",(req,res)=>{
   console.log("hello world");

   res.send("Hello world")
   
})

app.use("/api/router",router)

app.listen(port,()=>{
   console.log("server is running on : ",port );
   
})


























