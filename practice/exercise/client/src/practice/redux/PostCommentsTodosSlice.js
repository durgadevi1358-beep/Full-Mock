import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState={
    loading:false,
    error:null,
    data:{
        posts:[],
        comments:[],
        todos:[]
    }
}

export const fetchResource=createAsyncThunk("data/fetchData",async(resource,thunkAPI)=>{
    try {        
         const response=await axios.get(`https://jsonplaceholder.typicode.com/${resource}`);
         return {resource,data:response.data};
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

 const resourceSlice=createSlice({
    name:"Resource",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchResource.pending,(state)=>{
            state.loading=true;
            state.error=null
        }).addCase(fetchResource.fulfilled,(state,action)=>{
            state.loading=false;
            const {resource,data}=action.payload;
            state.data[resource]=data

        }).addCase(fetchResource.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload
        })
    }
})


export default resourceSlice.reducer