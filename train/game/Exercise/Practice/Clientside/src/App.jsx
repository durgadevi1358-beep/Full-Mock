import { useState } from 'react'
import { Routes,Route } from 'react-router'
import './App.css'
import Uploadimage from './components/uploadimage'
import Counter from './components/useState/Counter'
import CounterReducer from "./components/useReducer/CounterReducer"
import TodoList from './components/useState/TodoList'
import TodosCreate from './components/useState/axios/TodosCreate'
import TodoLists from './components/useState/axios/TodoLists'
import UpdateJson from './components/useState/axios/UpdateJson'


function App() {
 

  return (
    <>
     <Routes>
        <Route path='/cloudUpload' element={<Uploadimage/>}/>
        <Route path="/count" element={<Counter/>} />
        <Route path="/countReducer" element={<CounterReducer/>} />
        <Route path="/todoList" element={<TodoList/>} />
        <Route path="/todosCreate" element={<TodosCreate/>} />
        <Route path="/listTodo" element={<TodoLists/>} />
        <Route path="/updateJson/:id" element={<UpdateJson/>} />
     </Routes>
    </>
  )
}

export default App
