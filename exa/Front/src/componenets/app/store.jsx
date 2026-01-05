import {configureStore} from "@reduxjs/toolkit"
import TodoReducer from "../slices/TodoSlice.jsx"


export const store=configureStore({
    reducer:{
         todos:TodoReducer,
    }
})




