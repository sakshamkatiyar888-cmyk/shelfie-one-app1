import { useBooks } from "../context/BookContext";

function BookCard({ book, type }) {
  const { books, addBook, deleteBook,updateBook}=useBooks();

  const alreadyAdded = books.some(
    (item) =>
      item.title === book.title &&
      item.author === book.author
  );

  const getStatusColor = (status) => {
    switch ((status || "Unread").toLowerCase()) {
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

      {/* Cover */}
      {book.cover && (
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-60 object-cover rounded-lg mb-4"
        />
      )}

      {/* Title */}
      <h2 className="text-2xl font-bold text-white">
        📚 {book.title}
      </h2>

      {/* Author */}
      <p className="text-slate-300 mt-2">
        👤 {book.author}
      </p>

      {/* Status */}
      {type === "library" && (
        <>
          <label className="text-white block mt-3 mb-2">
            Status
          </label>
           <select
           value={book.status}
            onChange={(e)=>
              updateBook({
                ...book,
                status:e.target.value,
              })
            }
           className="w-full p-2 rounded-lg bg-slate-700 text-white">
            <option value="unread">Unread</option>
             <option value="reading">Reading</option>
              <option value="finished">Finished</option>
           </select>

          {/* Rating */}
          <p className="mt-3 text-yellow-400 text-lg">
            {"⭐".repeat(book.rating)}
          </p>
        </>
      )}

      {/* Search Result Buttons */}
      {type === "search" && (
        <>
          {alreadyAdded ? (
            <button
              disabled
              className="mt-5 w-full bg-green-600 text-white py-2 rounded-lg cursor-not-allowed"
            >
              ✅ Already Added
            </button>
          ) : (
            <button
              onClick={() => addBook(book)}
              className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
            >
              ➕ Add to Library
            </button>
          )}
        </>
      )}

      {/* Library Button */}
      {type === "library" && (
        <button
          onClick={() => deleteBook(book.id)}
          className="mt-5 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
        >
          🗑 Delete Book
        </button>
      )}
    </div>
  );
}

export default BookCard;