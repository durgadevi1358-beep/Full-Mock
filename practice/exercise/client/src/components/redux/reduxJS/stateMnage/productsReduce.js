

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"
const initialState={
    loading:false,
    products:[],
    error:false
}

export const fetchProducts=createAsyncThunk("products/fetchProducts",()=>{
    return  axios.get("https://fakestoreapi.com/products")
    .then((res)=>res.data.map((product)=>product.title))
    .catch((error)=>console.log(error))
})

const ProductSlice=createSlice({
    name:"Products",
    initialState,
    extraReducers:(builder)=>{
        
        builder.addCase(fetchProducts.pending,(state,action)=>{
          state.loading=true;
        }),
         builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading=false,
           state.products=action.payload,
           state.error = "";
        
        }),
         builder.addCase(fetchProducts.rejected,(state,action)=>{
           state.loading=false,
           state.error=action.error.message
        })

    }
})


export default ProductSlice.reducer


