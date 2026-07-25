import { useBooks } from "../context/BookContext";

function BookCard({ book }) {
  const { deleteBook } = useBooks();

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "reading":
        return "bg-yellow-500";
      case "finished":
        return "bg-green-600";
      default:
        return "bg-red-500";
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-5 shadow-lg border border-slate-700">
      {/* Title */}
      <h2 className="text-2xl font-bold text-white capitalize">
        📚 {book.title}
      </h2>

      {/* Author */}
      <p className="text-slate-300 mt-2 capitalize">
        👤 {book.author}
      </p>

      {/* Status */}
      <div className="mt-3">
        <span
          className={`px-3 py-1 rounded-full text-sm text-white ${getStatusColor(
            book.status
          )}`}
        >
          {book.status}
        </span>
      </div>

      {/* Rating */}
      <p className="mt-3 text-yellow-400 text-lg">
        {"⭐".repeat(book.rating)}
      </p>

      {/* Delete Button */}
      <button
        onClick={() => deleteBook(book.id)}
        className="mt-5 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
      >
        🗑 Delete Book
      </button>
    </div>
  );
}

export default BookCard;