function SearchBar({
  username,
  setUsername,
  onSearch,
  loading,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      onSearch("");
      return;
    }

    if (!loading) {
      onSearch(trimmedUsername);
    }
  };

  return (
    <div className="search-wrapper">
      <form className="search-box" onSubmit={handleSubmit}>
        <span className="search-icon">⌕</span>

        <input
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Search GitHub username..."
          aria-label="Search GitHub username"
        />

        <button
          className="search-button"
          type="submit"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
    </div>
  );
}

export default SearchBar;