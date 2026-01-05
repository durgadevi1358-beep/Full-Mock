 
// Create a component that paginates a list of 100 items, showing 10 per page. Allow navigation with Next/Prev buttons.


import React, { useState } from 'react';

const PaginationComponent = () => {
  // Create an array of 100 items (1 to 100)
  const items = Array.from({ length: 100 }, (_, index) => `Item ${index + 1}`)
  

  const itemsPerPage = 10;
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const [currentPage, setCurrentPage] = useState(1);

  // Get current items based on page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  // Navigation Handlers
  const goToPrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Pagination Example</h2>

      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div style={{ marginTop: '10px' }}>
        <button onClick={goToPrevious} disabled={currentPage === 1}>
          Previous
        </button>

        <span style={{ margin: '0 10px' }}>
          Page {currentPage} of {totalPages}
        </span>

        <button onClick={goToNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default PaginationComponent;
