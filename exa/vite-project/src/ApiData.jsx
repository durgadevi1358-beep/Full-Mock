import { useState, useEffect } from "react";

import ProductCard from "./ProductCard";
import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";

const PAGE_SIZE = 10;

const Pagination = () => {
  const [apidata, setApiData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsData = await fetch(
          "https://dummyjson.com/products?limit=200"
        )
          .then((res) => res.json())
          .catch((error) => {
            console.log(error);
          });
        setApiData(productsData.products);
        console.log(productsData.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalPages = Math.ceil(apidata.length / PAGE_SIZE);

  useEffect(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    const fetchProductsData = apidata.slice(startIndex, startIndex + PAGE_SIZE);

    setProducts(fetchProductsData);
  }, [apidata, currentPage]);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  console.log(pageNumbers);
  return (
    <div className="main">
      <h1>Pagination</h1>
      <div className="pagination">
        <button
          type="button"
          className="left-icon"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          {" "}
          <FiChevronsLeft />
        </button>
        {pageNumbers.map((num, i) => {
          return (
            <button
              type="button"
              key={i}
              className={`page-btn ${currentPage === num ? "active" : ""}`}
              onClick={() => setCurrentPage(num)}
            >
              {num}
            </button>
          );
        })}

        <button
          type="button"
          className="right-icon"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          {" "}
          <FiChevronsRight />
        </button>
      </div>
      <div className="cardContainer">
        {loading && <p>Loading...</p>}

        {!loading &&
          products &&
          products.map((api) => {
            return (
              <ProductCard
                key={api.id}
                image={api.images[0]}
                title={api.title}
              />
            );
          })}
      </div>
    </div>
  );
};
export default Pagination;
