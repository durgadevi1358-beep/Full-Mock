import React, { useContext } from 'react';
import { UserContext } from './UserContext.jsx';

const Navbar = () => {

const {setIsLoggedIn,isLoggedIn} =useContext(UserContext)

  return (
    <nav>
      <h1>App</h1>
      {isLoggedIn && <span>Welcome, User!</span>}
      <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>{isLoggedIn?"Logout":"Login"}</button>
    </nav>
  );
};

export default Navbar;


