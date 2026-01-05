import mongoose from "mongoose"

const productSchema=new mongoose.Schema({
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    image:{ type: String, required: false },
},{timestamps:true})

const Product=mongoose.model("product",productSchema)

export default Product





