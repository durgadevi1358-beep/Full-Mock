import { createSlice } from "@reduxjs/toolkit";

const initialState={
    burgerBuns:500
}

const burgerSlice=createSlice({
       name:"Burger",
       initialState,
       reducers:{
        Burger_Order:(state,action)=>{
         state.burgerBuns--
       }}

})


export default burgerSlice.reducer;

export const {Burger_Order} =burgerSlice.actions







