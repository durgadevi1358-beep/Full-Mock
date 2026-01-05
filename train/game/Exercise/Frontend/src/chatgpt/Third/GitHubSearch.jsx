import React, { useState, useEffect } from "react";

function GitHubSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // API call
  useEffect(() => {
    if (!debouncedQuery) return;
    fetch(`https://api.github.com/search/users?q=${debouncedQuery}`)
      .then((res) => res.json())
      .then((data) => setResults(data.items || []));
  }, [debouncedQuery]);

  return (
    <div>
      <h2>GitHub User Search</h2>
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2"
      />
      <ul>
        {results.map((user) => (
          <li key={user.id} className="flex items-center gap-2 p-2">
            <img src={user.avatar_url} alt="" className="w-10 h-10 rounded-full" />
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {user.login}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GitHubSearch;


