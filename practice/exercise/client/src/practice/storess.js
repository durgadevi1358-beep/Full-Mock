import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./redux/ProductSlice.js"

const store=configureStore({
    reducer:{
        Product: productReducer
    }
})


export default store
