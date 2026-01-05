// 4️⃣ Product List + Category Filter

// Requirements:

// Display product cards

// Buttons: "All", "Electronics", "Shoes", "Clothes"

// Filter products instantly

// Concepts Tested: filtering, mapping, reusable components.

import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

function CategoryFilter() {
  const [product, setProduct] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const getProductsData = await axios.get("https://dummyjson.com/products");
      console.log(getProductsData.data);
      setProduct(getProductsData.data.products);
    };
    fetchProducts();
  }, []);

  const filteredCategory =
    category == "all"
      ? product
      : product.filter((products, i) => products.category == category);

  const filteredSearch = filteredCategory.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredProducts = filteredSearch.sort((a, b) => {
    if (sorting == "LowToHigh") {
      return a.price - b.price;
    } else if (sorting == "HighToLow") {
      return b.price - a.price;
    }
    return 0;
  });
  console.log(filteredProducts);

  return (
    <div>
      {["beauty", "groceries", "furniture", "fragrances"].map((btn, i) => {
        return (
          <button
            onClick={() => setCategory(btn)}
            key={i}
            className="bg-gray-400 rounded p-2 m-2"
          >
            {btn}
          </button>
        );
      })}
      <select
        className=""
        value={sorting}
        onChange={(e) => setSorting(e.target.value)}
      >
        <option value={"Relevant"}>Relevant</option>
        <option value={"LowToHigh"}>Low to High</option>
        <option value={"HighToLow"}>High to Low</option>
      </select>
      <input
        type="text"
        placeholder="type the product title"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-4 gap-4 mt-6">
      {
        filteredProducts.map((product, i) => {
          return <ProductCard key={i} product={product} />;
        })}</div>
    </div>
  );
}

export default CategoryFilter;
