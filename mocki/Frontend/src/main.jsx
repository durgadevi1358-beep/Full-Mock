import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import FormData from './FormData.jsx'
import FormContext from './FormContext.jsx'
createRoot(document.getElementById('root')).render(
 <>
 <FormContext>
      <FormData/>
  </FormContext>    
  </>
)
