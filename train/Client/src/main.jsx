import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes,Route} from "react-router-dom"

// import Pagination from './Pagination.jsx'
// import Page from './page.jsx'
// import UserList from './exa/UserList.jsx'
// import ListApi from './exa/ListApi.jsx'
// import Init from './exa/Init.jsx'
// import ApiList from './exa/ApiList.jsx'
// import UserCheckboxList from './exa/checking.jsx'
// import CheckList from './compo/checkList.jsx'
import Pagee from './pagee.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
      
       <Routes>
        <Route path="/apiList"  element={<ApiList/>} />
        <Route path="/userCheck"  element={<UserCheckboxList/>} />
        <Route path="/init"  element={<Init/>} />
         <Route path="/Lists"  element={<ListApi/>} />
        <Route path="user" element={<UserList/>}/>
         <Route path='/' element={<Pagination/>} />
         <Route path="/next"  element={<Page/>} />
         <Route path ="/Pagee" element={<Pagee/>}/>
         </Routes>
       </BrowserRouter>
  </StrictMode>,
)


