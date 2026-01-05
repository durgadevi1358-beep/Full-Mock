import React, { useState } from "react";
import "./receipes.css"; 
import {recipesData} from "./receipes";
const RecipeFilterApp = () => {
  const [minRating, setMinRating] = useState(4)
  const [cartItems, setCartItems] = useState([]);

  let filtersData = recipesData.filter((recipe) => recipe.rating >= minRating)
  let totalRating = filtersData.reduce((sum, curr) => sum + curr.rating, 0);
  let avgRating = totalRating / filtersData.length || 1;

  const addToCart = (recipe) => {

    setCartItems((prev) => {
      if(prev.find((item)=>item.id===recipe.id)) {
    return prev
      }
    return [...prev,recipe]})
}

  return (
    <div className="container">
      <h1>🍽️ Recipe Explorer</h1>
      <div className="cart-container" >
        <div >
          <label htmlFor="ratingFilter" style={{ fontSize: "20px" }}>Filter by Rating :  </label>
          <select id="ratingFilter" onChange={(e) => setMinRating(parseFloat(e.target.value))} className="select">
            <option value={4.0}>4.0+</option>
            <option value={4.3}>4.3+</option>
            <option value={4.5}>4.5+</option>
            <option value={4.7}>4.7+</option>
            <option value={4.9}>4.9+</option>
          </select>
        </div>
        <div className="cart">
          🛒 Cart Items: {cartItems.length}
        </div>
      </div>

      <h3 className="rating">Average Rating: {avgRating.toFixed(2)} {filtersData.length}</h3>

      <div className="receipes-Card-Container">
        {
          filtersData && filtersData.map((receipe) => {
            return <div key={receipe.id} className="receipes-card">
              <img src={receipe.image} alt={receipe.image} />
              <h4>{receipe.name}</h4>
              <p>🍴 Cuisine: {receipe.cuisine}</p>
              <p>⭐ Rating: {receipe.rating} ({receipe.reviewCount} reviews)</p>
              <button onClick={() =>addToCart(receipe)}>Add to Cart</button>
            </div>
          })
        }
      </div>
    </div>
  );
};

export default RecipeFilterApp;
