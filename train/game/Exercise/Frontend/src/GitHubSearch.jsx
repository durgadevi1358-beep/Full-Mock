// You are required to build a small GitHub User Search application using React. The application should allow users to search for any GitHub profile by entering a username. The search can be triggered either by pressing the Enter key or by clicking a Search button. For this, you can use the API endpoint:
// https://api.github.com/users/{username}.

// Once the search is performed, the app should display the user’s profile details. These include the avatar image, full name and bio.

// As an extra step, the application should also fetch and display the latest 5 public repositories of the searched user. For this, you can use the API endpoint:
// https://api.github.com/users/{username}/repos?sort=created&per_page=5.

// Each repository displayed should include the repository name (as a clickable link to the GitHub repo).

// The app should handle different states gracefully. While the data is being fetched, show a “Loading…” message. If the username entered does not exist, display “User not found”. If the input field is empty and the user tries to search, show an error message like “Please enter a username”.
import React, { useEffect, useState } from "react";
import axios from "axios";

function GitHubSearch() {
  const [username, setUserName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);

  const fetchData = async () => {
    if (!username.trim()) {
      setError("Please enter a userName");
      return;
    }

    console.log("trjyj");

    setLoading(true);
    setError("");
    setUserData(null);
    setRepos([]);
    try {
      let fetchGitData = await axios.get(
        `https://api.github.com/users/${username}`
      );
      console.log(fetchGitData.data);
      if (!fetchGitData) {
        if (userRes.status === 404) {
          throw new Error("User not found");
        } else {
          throw new Error("Something went wrong");
        }
      }
      setUserData(fetchGitData.data);

      let fetchRepos = await axios.get(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
      );
      console.log(fetchRepos.data);
      if (!fetchRepos) {
        if (userRes.status === 404) {
          throw new Error("User not found");
        } else {
          throw new Error("Something went wrong");
        }
      }

      setRepos(fetchRepos.data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  function handleClick(e) {
    if (e.key === "Enter") {
      fetchData();
    }
  }

  return (
    <div>
      <div className=" flex justify-center items-center m-3">
        <input
          className="border-2 text-2xl border-black p-2 m-4 flex justify-center items-center"
          type="text"
          placeholder="githubuser"
          onChange={(e) => setUserName(e.target.value)}
          onKeyDown={handleClick}
        />
        <button
          onClick={fetchData}
          className="rounded cursor-pointer text-xl bg-black text-white p-2 m-4"
        >
          Search
        </button>
      </div>

      <div>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {userData && (
          <div>
            <img
              className="rounded w-24 h-24"
              src={userData.avatar_url}
              alt="gitImg"
            />
            <p>{userData.name}</p>
            <p>{userData.bio}</p>
          </div>
        )}
      </div>

      <div>
        {repos.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            <h4>Latest 5 Repositories:</h4>
            {repos.map((repo, i) => {
              return (
                <li key={repo.id}>
                  <a target="_blank" href={repo.html_url}>
                    {repo.name}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <div>No data found</div>
        )}
      </div>
    </div>
  );
}

export default GitHubSearch;
