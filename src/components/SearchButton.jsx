
function SearchButton({ onSearch, loading }) {
  return (
    <button
      className="search-button"
      onClick={onSearch}
      disabled={loading}
    >
      {loading ? "Buscando..." : "Buscar Livros"}
    </button>
  );
}

export default SearchButton;