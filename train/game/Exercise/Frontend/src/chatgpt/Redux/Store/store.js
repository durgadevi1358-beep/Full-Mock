import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "../ReduxPractice/counterSlice"


export const store=configureStore({
    reducer:{        
     counter:  counterReducer 
    }
})
