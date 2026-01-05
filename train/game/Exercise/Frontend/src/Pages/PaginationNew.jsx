import axios from "axios";
import React, { useEffect, useState } from "react";

function PaginationNew() {
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const postPerPage = 10;
  const totalPages = Math.ceil(data.length / postPerPage);

  const Paginate = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    const info = async () => {
      try {
        const fetchItems = await axios.get(
          "https://jsonplaceholder.typicode.com/todos"
        );
        setData(fetchItems.data);
        setError(false);
      } catch (error) {
        console.log(error.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    setTimeout(() => {
      (async () => await info())();
    }, 500);
  }, []);

  const indexOfLastPost = currentPage * postPerPage;

  const firstIndexOfPost = indexOfLastPost - postPerPage;

  const currentPosts = data.slice(firstIndexOfPost, indexOfLastPost);

  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <div className="flex">
          <ul className="flex flex-col justify-start items-start  p-0">
            {loading && <p> Loading... </p>}
            {error && (
              <p className="text-red-600 font-bold ">
                {" "}
                something went wrong...
              </p>
            )}
            {data &&
              currentPosts.map((item, i) => {
                return (
                  <li
                    className="bg-fuchsia-800  p-2 w-full items-start 
                    hover:border-dotted
                    hover:border-2
                      transition-all
                    text-start text-white rounded m-2"
                    key={item.id}
                  >
                    {item.id}-{item.title}
                  </li>
                );
              })}
          </ul>
        </div>
        <div>
          <button
            className="bg-slate-600 text-white p-2 border rounded m-2 "
            onClick={() => Paginate(1)}
          >
            First
          </button>
          <button
            className={`bg-slate-600 text-white p-2 border rounded m-2 `}
            disabled={currentPage === 1}
            onClick={() => Paginate(currentPage - 1)}
          >
            Previous
          </button>
          {new Array(totalPages).fill(0).map((_, i) => {
            return (
              <button
                key={i + 1}
                onClick={()=>Paginate(i+1)}
                className={`bg-slate-600 text-white p-2 border rounded m-2 ${currentPage===i+1?"bg-orange-700":"bg-slate-600"}`}
              >
                {i + 1}
              </button>
            );
          })}
          <button
            className={`bg-slate-600 text-white p-2 border rounded m-2 `}
            disabled={currentPage === totalPages}
            onClick={() => Paginate(currentPage + 1)}
          >
            Next
          </button>
          <button
            className="bg-slate-600 text-white p-2 border rounded m-2 "
            onClick={() => Paginate(totalPages)}
          >
            Last
          </button>
        </div>
      </div>
    </>
  );
}

export default PaginationNew;
