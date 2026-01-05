import axios from "axios";
import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import { FaChevronCircleLeft } from "react-icons/fa";
import { FaChevronCircleRight } from "react-icons/fa";

function Pagin() {
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const postPerPage = 10;

  const totalPages = Math.ceil(data.length / postPerPage);

  //   const Paginate = (page) => {
  //     setCurrentPage(page);
  //   };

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
        <div className="flex flex-row">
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
        <div className="">
          <ReactPaginate
            breakLabel={
                <span className="mr-4">...</span>
            }
            nextLabel={
              <span className="w-8 h-8 flex flex-row items-center justify-center bg-gray-400 rounded-md">
                <FaChevronCircleRight className="text-black w-6 h-6" />
              </span>
            }
            // onPageChange={handlePageClick}
            pageRangeDisplayed={3}
            pageCount={data.length}
            previousLabel={
              <span className="w-8 h-8 flex items-center justify-center bg-gray-400 rounded-md mr-4">
                <FaChevronCircleLeft className="text-black w-6 h-6 " />
              </span>

            }
            
            containerClassName="flex items-center justify-center mt-8 mb-4"
            pageClassName="border block mr-4 border-gray-300 hover:bg-gray-500 w-8 h-8 flex items-center justify-center rounded-md"
          />
        </div>
      </div>
    </>
  );
}

export default Pagin;
