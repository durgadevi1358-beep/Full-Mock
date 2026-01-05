// You are required to build a small GitHub User Search application using React. The application should allow users to search for any GitHub profile by entering a username. The search can be triggered either by pressing the Enter key or by clicking a Search button. For this, you can use the API endpoint:
// https://api.github.com/users/{username}.

// Once the search is performed, the app should display the user’s profile details. These include the avatar image, full name and bio.

// As an extra step, the application should also fetch and display the latest 5 public repositories of the searched user. For this, you can use the API endpoint:
// https://api.github.com/users/{username}/repos?sort=created&per_page=5.

// Each repository displayed should include the repository name (as a clickable link to the GitHub repo).

// The app should handle different states gracefully. While the data is being fetched, show a “Loading…” message. If the username entered does not exist, display “User not found”. If the input field is empty and the user tries to search, show an error message like “Please enter a username”.




import React, { useEffect,useState } from 'react'
import axios from "axios"


function GitHubUserSearch() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch GitHub user
  const fetchUser = async () => {
    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }

    setLoading(true);
    setError("");
    setUserData(null);
    setRepos([]);

    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) {
        if (userRes.status === 404) {
          throw new Error("User not found");
        } else {
          throw new Error("Something went wrong");
        }
      }
      const user = await userRes.json();
      setUserData(user);

      // Fetch latest 5 repos
      const reposRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
      );
      const reposData = await reposRes.json();
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchUser();
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>GitHub User Search</h2>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{ padding: "8px", width: "250px" }}
      />
      <button onClick={fetchUser} style={{ marginLeft: "10px", padding: "8px" }}>
        Search
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={userData.avatar_url}
            alt="avatar"
            width="120"
            style={{ borderRadius: "50%" }}
          />
          <h3>{userData.name || "No name available"}</h3>
          <p>{userData.bio || "No bio available"}</p>

          <h4>Latest 5 Repositories:</h4>
          {repos.length > 0 ? (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {repos.map((repo) => (
                <li key={repo.id}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {repo.name}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>No repositories found</p>
          )}
        </div>
      )}
    </div>
  );
}

export default GitHubUserSearch;





