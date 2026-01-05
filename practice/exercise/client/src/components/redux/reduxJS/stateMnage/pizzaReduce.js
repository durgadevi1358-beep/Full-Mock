import { createSlice } from "@reduxjs/toolkit";
import { burger_Order as burgerOrdered } from "./burgerReduce";



const initialState={
    pizzaBase:500
}

const pizzaSlice=createSlice({
    name:"Pizza",
    initialState,
    reducers:{
        pizza_Order:(state,action)=>{
            state.pizzaBase--
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(burgerOrdered,(state)=>{
            state.pizzaBase--;
        })
    }
})

export default pizzaSlice.reducer

export const {pizza_Order}=pizzaSlice.actions


