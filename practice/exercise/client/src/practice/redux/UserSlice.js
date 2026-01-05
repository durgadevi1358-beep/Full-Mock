import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState={
    loading:false,
    User:[],
    error:false
}

export const fetchUsers=createAsyncThunk("user/fetch",async(_,thunkAPI)=>{
    try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    return response.data;
  } catch (error) {
    // Handle different error cases
    if (error.response) {
      // The server responded with a status code outside 2xx
      if (error.response.status === 404) {
        return thunkAPI.rejectWithValue("User data not found (404)");
      } else if (error.response.status === 500) {
        return thunkAPI.rejectWithValue("Server error. Please try again later.");
      } else {
        return thunkAPI.rejectWithValue(`Unexpected error: ${error.response.status}`);
      }
    } else if (error.request) {
      // Request made but no response (network issue)
      return thunkAPI.rejectWithValue("Network error. Please check your internet connection.");
    } else {
      // Something else (maybe a config or syntax error)
      return thunkAPI.rejectWithValue("An unexpected error occurred.");
    }
  }
})

const userSlice=createSlice({
        name:"Users",
        initialState,
        extraReducers:(builder)=>{
           builder.addCase(fetchUsers.pending,(state)=>{
            state.loading=true
           }),
           builder.addCase(fetchUsers.fulfilled,(state,action)=>{
            state.loading=false,
            state.User=action.payload
           }),
            builder.addCase(fetchUsers.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload || "Something Went Wrong"
           })
        }
})



export default userSlice.reducer



