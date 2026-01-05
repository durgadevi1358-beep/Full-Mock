// 1️⃣ Pagination Component (Reusable)
// Requirements:

// Show list of items

// Next / Previous buttons

// Page numbers

// Disable buttons correctly

// Should work with any array

// Concepts Tested:

// Pagination logic, reusability, props.

import React, { useState } from "react";

function Pagination() {
  const items = Array.from({ length: 100 }, (_, i) => `items- ${i + 1}`);

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(items.length / 10);

  const lastIndex = currentPage * itemsPerPage;
  const startIndex = lastIndex - itemsPerPage;

  const currentItems = items.slice(startIndex, lastIndex);

  console.log(currentItems);

  return (
    <div className="m-8">
      <div>
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage == 1}
          className=" m-2 bg-gray-700 rounded p-2"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => {
          return (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className="m-2 bg-gray-700 rounded p-2"
            >
              {i + 1}
            </button>
          );
        })}
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage == totalPages}
          className="m-2 bg-gray-700 rounded p-2"
        >
          Next
        </button>
      </div>

      <ul>
        {currentItems.map((item, i) => {
          return <li key={i}>{item}</li>;
        })}
      </ul>
    </div>
  );
}

export default Pagination;
