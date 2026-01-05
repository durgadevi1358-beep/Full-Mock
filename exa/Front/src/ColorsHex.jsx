import React, { useState } from "react";
import { colorNameToHex } from "./colorData";
import "./color.css";

const ColorExplorer = () => {
const [color, setColor] = useState("");
  const [hexValue, setHexValue] = useState("");
   const [value,setValue]=useState("");
   
  function handleClick(){
    if (!value) return null;
    const hex = colorNameToHex(value.trim().toLowerCase());
    setColor(value);
  setHexValue(hex);
}

  return (
    <div className="container">
      <h1>Color Explorer</h1>
      <div className="input-section">
        <input
          type="text"
          data-testid="color-input"
          onChange={(e)=>setValue(e.target.value)}
          placeholder="Type a color name e.g. lavender"
        />
        <button onClick={handleClick} data-testid="search-button">
          🔍
        </button>
      </div>
        <div className="color-box" data-testid="color-box">
        <div
          style={{backgroundColor:hexValue || "transparent"}}
            className="preview"
            role="presentation"
            data-testid="color-preview"
          ></div>
        {hexValue? (
          <>
            <p data-testid="color-name">
              <strong>Name: {color}</strong>
            </p>
            <p data-testid="color-hex">
              <strong>Hex: {hexValue}</strong>
            </p>
          </>
        ) : (
          color && (
            <p data-testid="error-msg" style={{ color: "red" }}>
              Sorry, I couldn't recognize that color.
            </p>
          )
        )}
       
        </div>

    </div>
  );
};

export default ColorExplorer;
