import React, { useState } from "react";
import "./age.css"
function AgeCalculator() {

const [birthDate, setBirthDate] = useState(null);
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleClick = () => {
    if (!birthDate) {
      setError("Please select a date");
      setAge("");
      return;
    }

      let dateNowToday=new Date()

      let chekDOB=new Date(birthDate);



if(chekDOB>dateNowToday){
  return 
}
   let dateNow = new Date();
  const dob = new Date(birthDate);

if(dob>dateNow){
    setAge("")
    setError("Birthdate cannot be in the future")
    return;
}

    setError("");

    let year = dateNow.getFullYear() - dob.getFullYear();
    let month = dateNow.getMonth() - dob.getMonth();
    let days = dateNow.getDate() - dob.getDate();
    
    if (days < 0) {
      month--;
      let prevMonth = new Date(dateNow.getFullYear(), dateNow.getMonth(), 0);
          days += prevMonth.getDate();
         
    }

    if (month < 0) {
      year--;
      month += 12;
    }
    setAge(`${year} years, ${month} months, ${days} days`);
  };

  return (
   <div className="conatiner" style={{margin:"10px",padding:"20px", color:"red"}}>
      <h2 className="title" style={{margin:"10px",padding:"20px", color:"red",border:"1px solid gray",borderRadius:"5px", backgroundColor:"gray",  boxShadow:"5px 5px 15px rgba(0,0,0,0.5) "}}>Age Calculator</h2>
      <label className="label" data-testid="label-birthdate">Enter/Select a birthdate:</label>
      <input
        id="birthdate"
        onChange={(e) => {
          setBirthDate(e.target.value);
        }}
        type="date"
        className="input-date"
        data-testid="input-birthdate"
      />
      <button
        data-testid="btn-calculate"
        onClick={handleClick}
        className="btn-calc"
      >
        Calculate Age
      </button>
      {error && (
        <p className="error-msg"  data-testid="error-msg">
          {error}
        </p>
      )}
      {age && (
        <p className="age-result" data-testid="age-result">
          {age}
        </p>
      )}
    </div>
  );
}

export default AgeCalculator;
