import mongoose from "mongoose"

const connectDB=async(req,res)=>{
    mongoose.connection.on("connected",()=>{
        console.log("DB Connected")
    })
    await mongoose.connect(process.env.MONGO_URL)
}

export default connectDB



