
import { useState } from "react";

import Header from "./components/Header";
import SearchButton from "./components/SearchButton";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";

import { getBooks } from "./services/potterApi";

import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  async function handleSearch() {
    setLoading(true);
    setError("");
    setSelectedBook(null);

    try {
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      setError("Não foi possível buscar os livros. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <Header />

      <SearchButton
        onSearch={handleSearch}
        loading={loading}
      />

      {loading && <p>Buscando livros...</p>}

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={handleSearch}>Tentar novamente</button>
        </div>
      )}

      {!loading && books.length > 0 && (
        <>
          <BookList
            books={books}
            onSelect={setSelectedBook}
          />

          <BookDetails
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        </>
      )}
    </main>
  );
}

export default App;