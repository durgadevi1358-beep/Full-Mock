import React, { createContext, useState } from 'react';

// Create the context
const UserContext = createContext();

// Create a provider component
const UserProvider = ({ children }) => {

const [isLoggedIn,setIsLoggedIn]=useState(false)

  return (
    <UserContext.Provider value={{isLoggedIn,setIsLoggedIn}}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };





