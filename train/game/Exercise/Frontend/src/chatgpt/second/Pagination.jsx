import React from "react";
import { useEffect, useState } from "react";

import axios from "axios";

function Pagination() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = async () => {
      const fetchData = await axios.get(
        "https://jsonplaceholder.typicode.com/posts"
      )
      console.log(fetchData.data);
      setItems(fetchData.data);
    }
    data()
  }, []);

  const itemsPerPage = 10;

  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * 10;

  const endIndex = startIndex + itemsPerPage;

  const currentItems = items.slice(startIndex, endIndex);

  const totalpages =Math.ceil(items.length / itemsPerPage);

  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <div>
          <ul>
            {currentItems &&
              currentItems.map((item, i) => {
                return (
                  <li key={i} className="p-2 border-2 border-blue-400 flex">
                    {item.id} {item.title}
                  </li>
                );
              })}
          </ul>
        </div>
        <div>
          <button
            onClick={() => {
              setCurrentPage(currentPage - 1);
            }}
            className="bg-slate-400 p-2  m-2 rounded border disabled:bg-slate-300"
            disabled={currentPage == 1}
          >
            Prev
          </button>
          <span>
            Page {currentPage} of {totalpages}
          </span>
          <button
            onClick={() => {
              setCurrentPage(currentPage+ 1);
            }}
            className="bg-slate-400 p-2 m-2 rounded border disabled:bg-slate-300"
            disabled={currentPage == totalpages}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default Pagination;
