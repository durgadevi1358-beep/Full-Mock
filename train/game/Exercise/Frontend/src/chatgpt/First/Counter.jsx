import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col justify-center items-center p-5">
        <div className="m-2 bg-slate-600 py-3 px-8 rounded text-lg white text-white">
          {count}
        </div>
        <div className="flex gap-4">
          <button
            className="bg-pink-600 text-white rounded p-3 hover:shadow hover:shadow-black"
            onClick={() => setCount((prev) => prev + 1)}
          >
            Increment
          </button>
          <button
            className="bg-orange-500 text-white rounded p-3 hover:shadow hover:shadow-black"
            onClick={() =>
              setCount((prev) => {
                if (prev == 0) {
                  return 0;
                }
                return prev - 1;
              })
            }
          >
            Decrement
          </button>
          <button
            className="bg-lime-600 text-white rounded p-3 hover:shadow hover:shadow-red-800"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
