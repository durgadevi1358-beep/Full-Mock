import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Add from './componenets/USEState/Add.jsx'
import List from './componenets/USEState/list .jsx'
import Todo from './componenets/USEState/Todo.jsx'

import { store } from './componenets/app/store.jsx'
import {Provider} from "react-redux"
import AddTodo from './componenets/USEReducer/AddTodo.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UpdateTodo from './componenets/USEReducer/Update.jsx'
import BillingCounter from './Counters.jsx'
import ChipsInput from './Chips.jsx'
import Greeting from './TimeString.jsx'
import FaqAccordion from './FaqAccordion.jsx'
import ColorExplorer from './ColorsHex.jsx'
import TabSwitcher from './Tabs.jsx'
import DarkModeToggle from './Mode.jsx'
import AgeCalculator from './Age.jsx'
import CopyClipboard from './ClipBoard.jsx'
import { UserProvider } from './UserContext';
import Navbar from './Navbar.jsx'
import Dashboard from './Dashboard.jsx'
import './App.css'
import RecipeFilterApp from './Receipes.jsx'
import BlogPosts from './BlogPosts.jsx'





createRoot(document.getElementById('root')).render(
<>

<Todo/>
    {/* <BrowserRouter>
    <Provider store={store}> 
    <Routes> 
    <Route path='/' element={<AddTodo/>} />
    <Route path='/UpdateTodo/:id' element={<UpdateTodo/>} /> 
    
    </Routes>
    </Provider>
    </BrowserRouter>  */}

    {/* <BillingCounter/>
    <ChipsInput/>
    <Greeting/>
    <FaqAccordion/>
    <ColorExplorer/>
    <TabSwitcher/>
    <DarkModeToggle/>
    <AgeCalculator/>
    <CopyClipboard/> */}
   {/* <UserProvider>
    <div className="app">
        <Navbar />
        <Dashboard />
      </div>
   </UserProvider>
<RecipeFilterApp/>
     <BlogPosts/> */}
     
   
</>
)
