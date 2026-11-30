
const API_URL = "https://potterapi-fedeperin.vercel.app/pt/books";

export async function getBooks() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Não foi possível buscar os livros.");
    }

    const books = await response.json();

    if (!Array.isArray(books)) {
      throw new Error("A resposta da API não possui o formato esperado.");
    }

    return books;
  } catch (error) {
    console.error("Erro ao consultar PotterAPI:", error);
    throw error;
  }
}