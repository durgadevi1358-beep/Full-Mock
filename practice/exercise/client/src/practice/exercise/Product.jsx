import React, { useEffect, useState } from "react";
import { fetchProducts } from "../redux/ProductSlice";
import { useDispatch, useSelector } from "react-redux";


function Product() {
  const { loading, products, error } = useSelector((state) => state.Product);
  const [filteredCategory, setFilteredCategory] = useState([]);

  const [filteredPrice, setFilteredPrice] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleCheck = (category) => {
    setFilteredCategory((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = products.filter((product) => {
    if (filteredCategory.length == 0) {
      return true;
    }
    return filteredCategory.includes(product.category);
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (filteredPrice == "asc") return a.price - b.price;
    else if (filteredPrice == "desc") return b.price - a.price;
    return 0;
  });


  return (
    <div>
      {loading && <p>Loading...</p>}
      {!loading && error.length > 0 && <p> {error}</p>}
      {/* products List */}
      <ul>
        {sortedProducts.map((product, i) => {
          return (
            <li key={i}>
              {product.title} --
              <span> Category: {product.category} --</span>
              <span>Price: {product.price}</span>
            </li>
          );
        })}
      </ul>
      <ul>
        {["men's clothing", "women's clothing", "electronics", "jewelery"].map(
          (btn, i) => {
            return (
              <li key={i}>
                {" "}
                <input
                  type="checkbox"
                  checked={filteredCategory.includes(btn)}
                  onChange={() => handleCheck(btn)}
                />{" "}
                {btn}{" "}
              </li>
            );
          }
        )}
      </ul>
      <div>
        <h3>Sorted by Price</h3>
        <button
          className="border border-black rounded m-3 p-3"
          onClick={() => setFilteredPrice("asc")}
        >
          Low to High <br />
        </button>
        <button
          className="border border-black rounded m-3 p-3"
          onClick={() => setFilteredPrice("desc")}
        >
          High to Low <br />
        </button>
        <button
          className="border border-black rounded m-3 p-3"
          onClick={() => setFilteredPrice("")}
        >
          Clear Sort
        </button>
        <br />
      </div>
    </div>
  );
}
export default Product;










