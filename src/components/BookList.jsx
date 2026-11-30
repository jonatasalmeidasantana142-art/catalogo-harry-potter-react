
import BookItem from "./BookItem";

function BookList({ books, onSelect }) {
  return (
    <section className="book-list">
      <h2>Livros encontrados</h2>

      {books.map((book) => (
        <BookItem
          key={book.number}
          book={book}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}

export default BookList;