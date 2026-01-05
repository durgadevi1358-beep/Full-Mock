// 6️⃣ Debounced Search Box

// Requirements:

// Typing should NOT fetch immediately

// Fetch after 500ms delay

// Cancel previous timer

// Concepts Tested: debouncing, performance optimization.


import React, { useEffect, useState } from "react";
import axios from "axios";

function DebounceSearch() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [debouncedValue, setDebouncedValue] = useState("");

  // ⭐ Debounce Effect
  useEffect(() =>{
    const timer = setTimeout(() => {
      setDebouncedValue(query);
    }, 500); // 500ms delay

    return () => clearTimeout(timer); // cleanup old timer
  }, [query]);

  // ⭐ API call only when debounced value changes
  useEffect(() => {
    const fetchData = async () => {
      if (debouncedValue.trim().length === 0) {
        setData([]);
        return;
      }

      try {
        let res = await axios.get(
          `https://jsonplaceholder.typicode.com/posts?q=${debouncedValue}`
        );
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [debouncedValue]);

  return (
    <div className="p-6">
      <input
        type="text"
        placeholder="Search posts..."
        className="border p-2 rounded w-80"
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="mt-4">
        {data.map((item) => (
          <p key={item.id} className="border-b py-2">
            {item.title}
          </p>
        ))}
      </div>
    </div>
  );
}

export default DebounceSearch;
