import { createSlice } from "@reduxjs/toolkit";

const initialState={
    burgerBuns:100
}


const burgerSlice=createSlice({
    name:"Burger",
    initialState,
    reducers:{
        burger_Order:(state,action)=>{
            state.burgerBuns--
        }
    }
})

export default burgerSlice.reducer

export const {burger_Order}=burgerSlice.actions






