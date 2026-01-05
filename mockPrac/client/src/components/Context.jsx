import React, { useEffect, useState ,createContext} from 'react'

export const ThemeContext=createContext()

function ContextProvider({children}) {

    const [theme,setTheme] =useState(JSON.parse(localStorage.getItem("Theme"))||"light")
    
    useEffect(()=>{
       localStorage.setItem("Theme",JSON.stringify(theme))
    },[theme])
  return (
    <ThemeContext.Provider value={{theme,setTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}

export default ContextProvider


