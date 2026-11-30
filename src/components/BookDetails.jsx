
function BookDetails({ book, onClose }) {
  if (!book) return null;

  const year = book.releaseDate.match(/\d{4}/)?.[0] || "Ano desconhecido";

  return (
    <section className="book-details">
      <button className="close-button" onClick={onClose}>
        Fechar detalhes ✕
      </button>

      <img src={book.cover} alt={`Capa de ${book.title}`} />

      <div>
        <h2>{book.title}</h2>

        <p><strong>Ano:</strong> {year}</p>

        <p><strong>Sinopse:</strong> {book.description}</p>

        {book.pages && (
          <p><strong>Páginas:</strong> {book.pages}</p>
        )}
      </div>
    </section>
  );
}

export default BookDetails;
//teste