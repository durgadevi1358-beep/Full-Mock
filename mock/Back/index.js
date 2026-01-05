// You are tasked with building a simple RESTful APl using Node.js and Express to manage a list
// of books. The API should have a single endpoint to retrieve all books. The response should be
// in JSON format and include the book title, author, and publication year. Assume you have a
// MongoDB database set up with a collection called "books" containing the required data.
// Write the necessary code to create this API endpoint using Node js and Express.
// Please provide the exact code for the route handler function that retrieves all books from the
// database and returns them in the desired format.


import express from "express"
import connectDB from "./config/mongodb";


const app=express()

const port=process.env.PORT  || 5000
app.use(express.json());

app.get("/",(req,res)=>{
    console.log("hello");
    
    res.send("Hello World")
    
})

connectDB()


app.listen(port,()=>{
    console.log("server is running on :", port);
    
})
