import {configureStore} from "@reduxjs/toolkit"

import BurgerReducer from "./stateMnage/burgerReduce"
import PizzaReducer from "./stateMnage/pizzaReduce"
import ProductReducer from "./stateMnage/productsReduce"

export const stores=configureStore({
   reducer:{
       Burger:BurgerReducer,
       Pizza:PizzaReducer,
       Products:ProductReducer
   } 
})



