
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Check from './check.jsx'
import Api from './api.jsx'
import List from './components/list .jsx'
import Test from './components/test.jsx'
import CheckBox from './Training/CheckBox.jsx'
import Jsondata from './jsondata.jsx'
import Page from './page.jsx'
import Pagination from "./ApiData.jsx"
import TodoWithTimeout from './TodoWithtimeout.jsx'
import MultiSelectDropdown from "./Selected.jsx"
import ImageGallery from './ImageGallery.jsx'

createRoot(document.getElementById('root')).render(

  <>
     <App/>
       <Jsondata/>
    <Check/>
     <Api/>
     <List/>
     <Test/>
     <CheckBox/>
      
      <Page/>
     <Pagination />
     <TodoWithTimeout/>

     <ImageGallery/>
     <MultiSelectDropdown/>
   </>
)



