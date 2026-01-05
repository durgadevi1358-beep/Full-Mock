// Build a simple React application that performs the following:
// 2
// Fetch Data: Call the API https://jsonplaceholder.typicode.com/posts and fetch the list of posts.
// 3
// ​
// 4
// ​
// 5
// Display Titles: Render a list displaying only the title of each post.
// 6
// ​
// 7
// ​
// 8
// Search Functionality: Add an input box at the top. As the user types into this input box, filter the displayed list of titles in real-time to only show titles that include the typed text (case-insensitive).
// 9
// ​
// 10
// ​
// 11
// Bonus:
// 12
// Show a message like “No results found” if no titles match the search query.
// 13
// ​
// 14
// ​
// 15
// Add minimal styling to make the UI clean and readable.
// 16
// ​

import React from "react";
import { useState } from "react";
import { useEffect } from "react";

function Test() {
  const [info, setInfo] = useState("");
  useEffect(() => {
    const data = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const apiData = await response.json();
      setInfo(apiData);
    };
    data();
  }, []);

  function onChangeHandler(e) {
    let storeData = info.filter((item) =>
      item.title.toLowerCase().includes(e.target.value.toLowerCase())
    );
    if (!storeData) {
      return null;
    }
    setInfo(storeData);
  }

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="enter text"
          style={{ padding: "10px" }}
          onChange={onChangeHandler}
        />
        <div>
          <ul>
            {info.length > 0 ? (
              info.map((item, index) => {
                return <li key={index}>{item.title} </li>;
              })
            ) : (
              <div>no data found</div>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Test;
