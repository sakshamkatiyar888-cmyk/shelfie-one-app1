import { useBooks } from "../context/BookContext";
import BookCard from "./BookCard";

function BookList({ type }) {
  const { filteredBooks, searchResults } = useBooks();

  // Decide which list to show
  const data = type === "search" ? searchResults : filteredBooks;

  // Search Results
  if (type === "search") {
    if (searchResults.length === 0) return null;

    return (
      <div className="mt-10">
        <h2 className="text-3xl font-bold text-white mb-6">
          🔍 Search Results
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResults.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              type="search"
            />
          ))}
        </div>
      </div>
    );
  }

  // Library
  if (filteredBooks.length === 0) {
    return (
      <div className="mt-10 bg-slate-800 p-6 rounded-xl text-center">
        <h2 className="text-2xl font-bold text-white">
          📚 Your Library
        </h2>

        <p className="text-slate-400 mt-3">
          No books added yet.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-white mb-6">
        📚 Your Library
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            type="library"
          />
        ))}
      </div>
    </div>
  );
}

export default BookList;