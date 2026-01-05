import React, { useState } from 'react'

function Page() {
 const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);

  // State for current page
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Calculate indexes
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  // Total pages
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Handlers
  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="p-4 flex flex-col items-center">
      <h2 className="text-xl font-bold mb-4">Pagination Example</h2>

      {/* Items */}
      <ul className="space-y-2">
        {currentItems.map((item, i) => (
          <li
            key={i}
            className="p-2 border rounded w-48 text-center bg-gray-100"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Controls */}
      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="px-4 py-2 border rounded bg-gray-200 disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 border rounded bg-gray-200 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Page



