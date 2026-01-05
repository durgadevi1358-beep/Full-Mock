import { useCallback, useState } from "react";

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

export default function SearchBox() {
  const [text, setText] = useState("");

  // debounced function memoized
  const debouncedSearch = useCallback(
    debounce((value) => {
      console.log("Searching for:", value);
    }, 500),
    []
  );

  function handleChange(e) {
    setText(e.target.value);
    debouncedSearch(e.target.value); // calling debounced
  }

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Search here..."
        style={{ padding: "8px", width: "250px" }}
      />
    </div>
  );
}
