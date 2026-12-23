function SearchBar({ search, setSearch }) {
  return (
    <div className="search-box">
      <span className="search-icon">⌕</span>
      <input
        type="text"
        placeholder="Search students by name or course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search && (
        <button onClick={() => setSearch("")} className="clear-btn">
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;