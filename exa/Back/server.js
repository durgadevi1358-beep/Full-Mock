// Develop a RESTful API endpoint in Node js using Express.js to retrieve a list of all orders for a
// specific customer. The API endpoint should accept a customerId as a path parameter and
// return a JSON response containing an array of order objects. Each order object should have
// the properties orderId, productid, quantity, and orderDate . Assume you have a orders
// array containing the necessary data. Implement the necessary route handling and middleware
// to secure the API endpoint.
// [
// {
// "orderld": 1,
// "productid": 10,
// 'quantity": 2,
// "orderDate": "2022-01-01"
// },
// {
// "orderld": 2,
// "productid": 20,
// "quantity": 3,
// "orderDate": "2022-01-15"
// },
// {
// "orderld": 3.
// "productld": 10,
// "quantity": 1,
// "orderDate": "2022-02-01"
// }
// ]
 
// Write the exact code to implement this API endpoint, including any necessary Express.js
// middleware for security purposes.




const data= [
{
"orderld": 1,
"productid": 10,
"quantity": 2,
"orderDate": "2022-01-01"
},
{
"orderld": 2,
"productid": 20,
"quantity": 3,
"orderDate": "2022-01-15"
},
{
"orderld": 3,
"productld": 10,
"quantity": 1,
"orderDate": "2022-02-01"
}
]



import express from "express"

import cors from "cors"

import dotenv from "dotenv"

import mongoose from "mongoose"

const app=express()
dotenv.config()
app.use(express.json())
app.use(cors())


const port=process.env.PORT || 7000


// const connectDB=async()=>{
//   mongoose.connection.on("connected",()=>{
//     console.log("DB connected");
    
//   });
//   mongoose.connect(`${process.env.MONGO_URI}`)
// }

// connectDB()

// const productSchema=new mongoose.Schema({

 
 
// })




app.get("/",(req,res)=>{
 try {
  
    res.status(202).json(data)
    

 } catch (error) {
  console.log(error.message);
  res.status(502).json("Something went wrong")
  
 }
  
})

app.put("/updata/:id",async(req,res)=>{
 try {
  
   const id=await req.params.id;
   console.log(id);

   let ans=data.filter((item)=>{
     return id==item.orderld
    
  

   })
   


if(ans.length>0){
  console.log("good");
  
}else{
  console.log("error");
  
}
    res.json(ans)
    

 } catch (error) {
  console.log(error.message);
  res.status(502).json("Something went wrong")
  
 }
  
})



app.listen(port,()=>{
  console.log("Server is running on :",port);
  
})









































