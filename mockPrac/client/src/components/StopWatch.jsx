// 1️⃣1️⃣ Stopwatch App

// Requirements:

// Start, stop, reset

// Show time in mm:ss

// Concepts Tested: intervals, performance.


import React, { useState, useRef, useEffect } from "react";

function StopWatch() {


  const [time, setTime] = useState(0); // total seconds
  const intervalRef = useRef(null);
  // Start the timer

  function handleStart(){

    if (intervalRef.current !== null) return; // prevent multiple intervals
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  }

  // Stop the timer
  function handleStop() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  // Reset timer

  function handleReset() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  }

  // Format mm:ss
  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  // Cleanup interval on unmount
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="flex flex-col justify-center items-center py-4">
      <div className="text-4xl font-bold mb-4">
        {minutes}:{seconds}
      </div>

      <div>
        <button
          onClick={handleStart}
          className="p-2 m-2 rounded bg-green-800 text-white"
        >
          Start
        </button>

        <button
          onClick={handleReset}
          className="p-2 m-2 rounded bg-orange-600 text-white"
        >
          Reset
        </button>

        <button
          onClick={handleStop}
          className="p-2 m-2 rounded bg-black text-white"
        >
          Stop
        </button>
      </div>
    </div>
  );
}

export default StopWatch;
