
import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState={
    loading:false,
    products:[],
    error:false
}

export const fetchProducts=createAsyncThunk("products/fetch",async(_,thunkAPI)=>{
    try {
        const response=await axios.get("https://fakestoreapi.com/products");
        return response.data
    } catch (error) {
        if(error.response){
            if(error.response.status==404){
               return thunkAPI.rejectWithValue("Product Data Not Found (404).")
            }
            else if(error.response.status==500){
               return thunkAPI.rejectWithValue("Server Error.Please try again later.")
            }else{
                  return thunkAPI.rejectWithValue(`unExpected error . ${error.response.status}.`)
            }
           
        }else if(error.request){
               return thunkAPI.rejectWithValue(`Network error . Please check your internet connection.`)
        }else{
             return thunkAPI.rejectWithValue(" An unexpected error occured.")
        }
    }
})

const productSlice=createSlice({
       name:"Products",
       initialState,
       extraReducers:(builder)=>{
          builder.addCase(fetchProducts.pending,(state)=>{
            state.loading=true;
          }),
          builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading=false,
            state.products=action.payload,
            state.error=""
          }),
          builder.addCase(fetchProducts.rejected,(state,action)=>{
           state.loading=false,
           state.error=action.payload
          })
       }
})

export default productSlice.reducer






