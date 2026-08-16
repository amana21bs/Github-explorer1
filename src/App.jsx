import { useEffect, useState } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";
import ProfileCard from "./components/ProfileCard";
import RepositoryCard from "./components/RepositoryCard";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
  const savedTheme = localStorage.getItem("github-explorer-theme");

  if (savedTheme) {
    return savedTheme === "dark";
  }

  return true;
});


  const [username, setUsername] = useState("");
  const [debouncedUsername, setDebouncedUsername] = useState("");

  const [user, setUser] = useState(null);
  const [repositories, setRepositories] = useState([]);

  const [repoSearch, setRepoSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Debounce username input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedUsername(username.trim());
    }, 600);

    return () => clearTimeout(timer);
  }, [username]);

  useEffect(() => {
  localStorage.setItem(
    "github-explorer-theme",
    darkMode ? "dark" : "light"
  );
}, [darkMode]);

  // Filter repositories
  const filteredRepositories = repositories.filter((repository) =>
    repository.name
      .toLowerCase()
      .includes(repoSearch.toLowerCase())
  );

  // Search GitHub user
  const searchUser = async (searchUsername) => {
    if (!searchUsername) {
      setError("Please enter a GitHub username.");
      return;
    }

    setLoading(true);
    setError("");
    setUser(null);
    setRepositories([]);
    setRepoSearch("");

    try {
      // Fetch user profile
      const response = await fetch(
        `https://api.github.com/users/${searchUsername}`
      );

      if (!response.ok) {
        throw new Error("GitHub user not found.");
      }

      const data = await response.json();

      // Fetch repositories
      const repoResponse = await fetch(
        `https://api.github.com/users/${searchUsername}/repos?sort=updated&per_page=6`
      );

      if (!repoResponse.ok) {
        throw new Error("Unable to load repositories.");
      }

      const repoData = await repoResponse.json();

      setUser(data);
      setRepositories(repoData);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Header */}
      <header className="header">
        <div className="container nav">
          <div className="logo">
            <span className="logo-icon">⌘</span>
            <span>GitHub Explorer</span>
          </div>

          <ThemeToggle
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-content">

            {/* Hero Badge */}
            <div className="hero-badge">
              ✦ Explore the developer world
            </div>

            {/* Hero Heading */}
            <h1>
              Discover amazing
              <span> GitHub profiles.</span>
            </h1>

            <p>
              Search GitHub users, explore their repositories,
              and discover what developers are building.
            </p>

            {/* Main Search */}
            <SearchBar
              username={username}
              setUsername={setUsername}
              onSearch={() => searchUser(debouncedUsername)}
              loading={loading}
            />

            {/* Loading */}
            {loading && <Loading />}

            {/* Error */}
            {error && <ErrorMessage message={error} />}

            {/* Profile */}
            {user && <ProfileCard user={user} />}

            {/* Repositories */}
            {repositories.length > 0 && (
              <section className="repositories-section">

                <div className="repositories-heading">
                  <div>
                    <span className="section-label">
                      Developer projects
                    </span>

                    <h2>Repositories</h2>
                  </div>

                  <span className="repo-count">
                    {filteredRepositories.length} projects
                  </span>
                </div>

                {/* Repository Search */}
                <div className="repo-search">
                  <span>⌕</span>

                  <input
                    type="text"
                    value={repoSearch}
                    onChange={(event) =>
                      setRepoSearch(event.target.value)
                    }
                    placeholder="Filter repositories..."
                    aria-label="Filter repositories"
                  />
                </div>

                {/* Filtered Repository Results */}
                {filteredRepositories.length > 0 ? (
                  <div className="repositories-grid">
                    {filteredRepositories.map((repository) => (
                      <RepositoryCard
                        key={repository.id}
                        repository={repository}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="no-results">
                    <span>⌕</span>

                    <h3>No repositories found</h3>

                    <p>
                      Try searching with a different repository name.
                    </p>
                  </div>
                )}

              </section>
            )}

          </div>
        </section>
      </main>

      <footer className="footer">
  <div className="container footer-content">
    <p>
      © 2026 GitHub Explorer | Built with React & GitHub REST API
    </p>

  </div>
</footer>

    </div>
  );
}

export default App;