import { createSlice } from "@reduxjs/toolkit";
import { Burger_Order as burgerOrdered } from "./BurgerSlice";

const initialState={
    pizzaBase:100
}

const pizzaSlice=createSlice({
     name:"Pizza",
     initialState,
      reducers:{
       Pizza_Order:(state,action)=>{
            state.pizzaBase--;
       },
    },
       extraReducers:(builder)=>{
        builder.addCase(burgerOrdered,(state)=>{
            state.pizzaBase--;
        })    
    }
})


export default pizzaSlice.reducer;

export const {Pizza_Order} = pizzaSlice.actions;


