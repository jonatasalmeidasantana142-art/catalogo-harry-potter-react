
function BookItem({ book, onSelect }) {
  const year = book.releaseDate.match(/\d{4}/)?.[0] || "Ano desconhecido";

  return (
    <button
      className="book-item"
      onClick={() => onSelect(book)}
    >
      <span>{book.title}</span>
      <span>{year}</span>
    </button>
  );
}

export default BookItem;