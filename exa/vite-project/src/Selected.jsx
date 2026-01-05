
import React, { useRef, useState } from 'react';
// import "./styles.css";
// import {ChevronDown} from "lucide-react"

const OPTIONS = Array.from({ length: 10 },
  (_, i) => (`Option ${i + 1}`))


function MultiSelectDropdown() {

  const [isOpen, setOpen] = useState(false);
  const [selectedOptions,  setSelectedOptions] = useState([]);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const dropdownRef = useRef(null);

  function handleChecked(option){
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option) // uncheck
        : [...prev, option] // check
    );
  }

  function handleReset() {
    setSelectedOptions([]);
    setResult(null);
    setError("");
  }

  function handleSubmit() {
    if (selectedOptions.length == 0) {
     
      setError("Please select atleast one option");
      return;
    }

    setError("")
  setResult(selectedOptions.join(", "))
  }

  return (
    <div className="dropdown-container">
      <h2 className="dropdown-title">Multiselect Dropdown Menu</h2>
      <label className="dropdown-label">Select Options:</label>
      <div className="dropdown-wrapper">
        <button onClick={()=>setOpen(!isOpen)} className="dropdown-toggle">
          <span className="dropdown-icon">
             {/* <ChevronDown /> */}
          </span>
          <span className="dropdown-button-label">{
                   selectedOptions.length>0?selectedOptions.length +" " +"selected":
            "Choose Options"}</span>
        </button>
        {isOpen && (
          <ul className="dropdown-menu">
            <li className="dropdown-reset" onClick={handleReset}>
              Reset Selection
            </li>
          {  OPTIONS.map((option)=>{
            return (<li key={option} className="dropdown-option">
              <input type="checkbox" checked={selectedOptions.includes(option)}
                onChange={() => handleChecked(option)} />
              <span className="option-label">{option}</span>
            </li>)
          })}
          </ul>
        )}
      </div>

      <button className="submit-button" onClick={handleSubmit}>Submit</button>
      <div className="result-area">
        {result && <p>{result}</p>}
      </div>
    </div>
  );
}

export default MultiSelectDropdown;


