// Create a component that paginates a list of 100 items, showing 10 per page. Allow navigation with Next/Prev buttons.

import React, { useState} from "react";

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const items = Array.from({length:100},(_,i)=>`item ${i+1}`)
 
console.log(currentPage);

  const perPage = 10;
  const totalPages = Math.ceil(items.length / perPage);


  let lastIndexofItems = currentPage *perPage;

    let firstIndexofItems =lastIndexofItems-perPage;
  
   const currentItems = items.slice(firstIndexofItems, lastIndexofItems);
   console.log(currentItems);
   
  return (
    <div>
      <ul>
        {currentItems.map((item) => {
          return <li key={item.id}>{item}</li>;
        })}
      </ul>

      <button
        onClick={() => setCurrentPage((prev) => prev - 1)}
        disabled={currentPage == 1}
      >
        prev
      </button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => setCurrentPage((prev) => prev + 1)}
        disabled={currentPage == totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default App;
