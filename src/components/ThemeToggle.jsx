function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      className="theme-toggle"
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle dark and light mode"
    >
      <span>{darkMode ? "☀️" : "🌙"}</span>
    </button>
  );
}

export default ThemeToggle;