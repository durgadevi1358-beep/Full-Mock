// 1️⃣4️⃣ UseReducer Counter

// Requirements:

// Increment, decrement, reset

// Use useReducer instead of useState

import React, { useReducer } from "react";

function reducer(state, action){

  switch (action.type){
    case "Increment":
     return {count : state.count + 1}
    case "Decrement":
      return  {count : state.count == 0 ? 0 : state.count-1}
    case "Reset":
      return {count :0 }
    default:
      return state;
  }
}

function CounterReducer() {
  const [state, dispatch] = useReducer(reducer, { count: 1});

  return (
    <div className="flex flex-col justify-center items-center">
      <div className="m-2 text-2xl">{state.count}</div>
      <div className="flex flex-row gap-2">
        <button
          onClick={() => dispatch({ type: "Increment" })}
          className="bg-red-700 p-2 rounded"
        >
          Increment
        </button>
        <button
          onClick={() => dispatch({ type: "Decrement" })}
          className="bg-red-700 p-2 rounded"
        >
          Decrement
        </button>
        <button
          onClick={() => dispatch({ type: "Reset" })}
          className="bg-red-700 p-2 rounded"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterReducer;
