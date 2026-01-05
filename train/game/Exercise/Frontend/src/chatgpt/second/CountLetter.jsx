import React, { useState } from "react";

function CountLetter() {
  const MAX = 200;
  const [text, setText] = useState("");
  const remaining = MAX - text.length;

  return (
    <>
      <div className="flex flex-col max-w-3xl m-3 p-2 items-center justify-center  ">
        <label htmlFor="text-area">Text area</label>
        <textarea
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX}
          className="border-2 w-96 m-4 p-2 h-44"
          placeholder="Please text anything"
          id="text-area"
        />
        <div className="flex  flex-row w-96 justify-between items-center">
          <span className="p-2">
            Characters: {text.length}/{MAX}
          </span>
          <span className="p-2">{remaining} left</span>
        </div>
        <div className="w-96 h-2 bg-white rounded border-2">
           <div style={{width:`${text.length/MAX *100}%`,background:`${remaining<=20?"#ef4444":"blue"} `,height:"100%"}}></div>
        </div>
      </div>
    </>
  );
}

export default CountLetter;
