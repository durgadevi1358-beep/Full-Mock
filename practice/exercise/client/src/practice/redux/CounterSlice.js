import { createSlice } from "@reduxjs/toolkit";

const initialState={
    count:0
}


 const CounterSlice=createSlice({
    name:"Count",
    initialState,
    reducers:{
        Increment:(state)=>{
           state.count++
        },
        Decrement:(state)=>{
           state.count--
        },
        IncrementByNumber:(state,action)=>{
          state.count+=action.payload
        },
        Reset:(state)=>{
          state.count=0
        }
    }
})

export default CounterSlice.reducer;
export const {Increment,Decrement,IncrementByNumber,Reset} =CounterSlice.actions




