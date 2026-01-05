import React, { useState, useEffect } from "react";
import "./time.css";

export default function Greeting() {

  const [time,setTime] =useState("")
  const [greeting, setGreeting] = useState("");

  useEffect(() => {

    function updateTimeAndGreeting() {
      const now = new Date();
      const currTime = now.toLocaleTimeString("en-US", { hour12: true });
      setTime(currTime);

      let hour = now.getHours(); // 0–23

      if (hour < 5) {
        setGreeting("Good Night! 🌙✨");
      } else if (hour < 12) {
        setGreeting("Good Morning! ☀️");
      } else if (hour < 17) {
        setGreeting("Good Afternoon! 🌤️");
      } else if (hour < 20) {
        setGreeting("Good Evening! 🌆");
      } else {
        setGreeting("Good Night! 🌙✨");
      }
    }

updateTimeAndGreeting()
    
const handleTime = setInterval(updateTimeAndGreeting, 1000);

    return () => clearInterval(handleTime);
},[])



  return (
    <div 
      className="modal-content"       
      style={{
        textAlign: "center",
        padding: "50px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f5",
        color: "#333",
      }}
    >
      <p>{greeting}</p>
      <div style={{
        textAlign: "center",
        padding: "10px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "grey",
        borderRadius:"50px",
        color: "#333",
      }}>{time}</div>
    </div>
  );
}
