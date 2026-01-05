import React, { useEffect, useState } from 'react';
import './mode.css'

function DarkModeToggle() {

 
  const [checked,setChecked]=useState(false);

 
  

  return (
     <div className={`container ${checked ? "dark-mode" : "light-mode"}`}>
      <h1>Dark Mode Toggle</h1>
      <div className="toggle-container">
        <label className="switch">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => setChecked(!checked)}
          />
          <span className="slider round"></span>
        </label>
        <span className="mode-text">
          {checked ? "Dark Mode" : "Light Mode"}
        </span>
      </div>
    </div>
  );
}

export default DarkModeToggle;