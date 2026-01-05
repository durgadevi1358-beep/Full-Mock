// 9️⃣ Theme Switcher (Light/Dark)

// Requirements:

// Toggle theme

// Save theme in localStorage

// Concepts Tested: context API or simple state, persistence.

import React from 'react'
import { useContext } from 'react';
import { ThemeContext } from './Context';

function Theme() {

  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  return (
     <div className={`h-screen flex flex-col items-center justify-center 
        ${theme === "light" ? "bg-white text-black" : "bg-black text-white"}`}>
      <h1 className="text-3xl mb-4">Current Theme: {theme}</h1>

      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Toggle Theme
      </button>
    </div>
  )
}

export default Theme

