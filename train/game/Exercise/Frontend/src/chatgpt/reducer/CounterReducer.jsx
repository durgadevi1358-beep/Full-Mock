import React, { useReducer } from "react";

function reducer(state,action){

    switch(action.type){
        case "Increment":         
           return {count:state.count+1 }
        break;
         case "Decrement":
           return { count: state.count > 0 ? state.count - 1 : 0 };
        break;
         case "Reset":
           return {count:0 }
        break;
        default:
            return state;

    }

}

function CounterReducer() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <>
      <div className="flex flex-col justify-center items-center p-5">
        <div className="m-2 bg-slate-600 py-3 px-8 rounded text-lg text-white">
          {state.count}
        </div>
        <div className="flex gap-4">
          <button
            className="bg-pink-600 text-white rounded p-3 hover:shadow hover:shadow-black"
            onClick={() =>dispatch({type:"Increment"})}
          >
            Increment
          </button>
          <button
            className="bg-orange-500 text-white rounded p-3 hover:shadow hover:shadow-black"
            onClick={() =>dispatch({type:"Decrement"})}
            
          >
            Decrement
          </button>
          <button
            className="bg-lime-600 text-white rounded p-3 hover:shadow hover:shadow-red-800"
            onClick={() =>dispatch({type:"Reset"})}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default CounterReducer;
