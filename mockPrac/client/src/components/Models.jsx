// 8️⃣ Modal Component

// Requirements:

// Click button → open modal

// Modal has overlay + close button

// Must close when clicking outside

// Concepts Tested: portals, conditional UI.

import React, { useState, useRef } from "react";

function Models() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const modalRef = useRef(null);

  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setOpen(false);
    }
  };

  return (
    <div className="flex justify-center items-center mt-10">
      {!open && (
        <button
          className="bg-slate-600 text-white rounded p-2"
          onClick={() => setOpen(true)}
        >
          Open
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
          onClick={handleOutsideClick}
        >
          <div
            ref={modalRef}
            className="bg-white w-80 p-6 shadow-xl rounded flex flex-col"
          >
            <div className="flex flex-row justify-between">
              {" "}
              <span>Form</span>{" "}
              <span
                onClick={() => setOpen(false)}
                className="shadow px-2 rounded cursor-pointer "
              >
                X
              </span>
            </div>

            <div className="py-2">
              <input
                type="text"
                placeholder="Text here"
                onChange={(e) => setText(e.target.value)}
                className="outline-none border-b-2 w-full p-1 border-black"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Models;
