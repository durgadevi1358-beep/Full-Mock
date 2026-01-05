import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Increment,Decrement,Reset } from "../ReduxPractice/counterSlice";

function CounterRedux(){

    const count=useSelector(state=>state.counter.value);
    const dispatch=useDispatch()

  return (
    <>
      <div className="flex flex-col justify-center items-center p-5">
        <div className="m-2 bg-slate-600 py-3 px-8 rounded text-lg text-white">{count}</div>
        <div className="flex gap-4">
          <button
            className="bg-pink-600 text-white rounded p-3 hover:shadow hover:shadow-black"
           onClick={()=>dispatch(Increment())}
          >
            Increment
          </button>
          <button
            className="bg-orange-500 text-white rounded p-3 hover:shadow hover:shadow-black"
            onClick={()=>dispatch(Decrement())}
          >
            Decrement
          </button>
          <button
            className="bg-lime-600 text-white rounded p-3 hover:shadow hover:shadow-red-800"
            onClick={()=>dispatch(Reset())}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default CounterRedux;
