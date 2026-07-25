import { useBooks } from "../context/BookContext";
import BookCard from "./BookCard";

function BookList() {
  const { books,search } = useBooks();

  if (books.length === 0) {
    return (
      <div className="mt-8 bg-slate-800 p-6 rounded-xl text-center">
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
    <div className="mt-8">
      <h2 className="text-3xl font-bold text-white mb-6">
        📚 Your Library
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default BookList;