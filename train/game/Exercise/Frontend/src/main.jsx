import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import {Provider} from "react-redux"
import { store } from './chatgpt/Redux/Store/store.js'
import { ToastContainer, toast } from 'react-toastify';
import ContextTodo from './chatgpt/First/Context/ContextTodo.jsx'
import GitHubUserSearch from './GitHubSearchFunc.jsx'
import ItemList from './ItemList.jsx'
import CountLetter from './chatgpt/second/CountLetter.jsx'
import GitHubSearch from './GitHubSearch.jsx'
createRoot(document.getElementById('root')).render(
  // <BrowserRouter>
  // <ContextTodo>
  // <ToastContainer/>
  // <Provider store={store}>
  //   <App />
  //   <CountLetter/>
  //   <GitHubUserSearch/>
  //   <ItemList/>
  //   </Provider>
  //   </ContextTodo>
   
  // </BrowserRouter>


  <>
   <GitHubSearch/>
  </>
)
