import { createSlice } from "@reduxjs/toolkit";
const initialState=[]

export const TodosSlice=createSlice({
    name:"todos",
    initialState,
    reducers:{
        addTodo(state,action){
            state.push(action.payload)
        },
      
        deleteTodo(state,action){

         return state.filter((item)=>item.id!==action.payload)  
        },
        updateTodo(state,action){

            let {id,uname,udesc}=action.payload
         return state.map((item)=>item.id==id?{name:uname,desc:udesc}:item)  
        }
    
    }
})

export const  {addTodo,deleteTodo,updateTodo}=TodosSlice.actions

export default TodosSlice.reducer
