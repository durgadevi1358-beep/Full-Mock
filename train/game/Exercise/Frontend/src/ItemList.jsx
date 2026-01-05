import React, { useEffect, useState } from "react";
import data from "./data.json"; // Import local JSON file

function ItemList() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load items from JSON file
  useEffect(() => {
    setItems(data);
  }, []);

  // Handle search input
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filter items: visible and match search
  const filteredItems = items.filter(
    (item) =>
      item.visible &&
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Item List</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search items..."
        value={searchTerm}
        onChange={handleSearch}
        style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
      />

      {/* Conditional Rendering */}
      {filteredItems.length > 0 ? (
        <ul>
          {filteredItems.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      ) : (
        <p>No items found</p>
      )}
    </div>
  );
}

export default ItemList;




