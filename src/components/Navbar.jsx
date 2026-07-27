import { useBooks } from "../context/BookContext";

function Navbar() {
  const { books } = useBooks();

  const reading = books.filter(
    (book) => book.status.toLowerCase() === "reading"
  ).length;

  const finished = books.filter(
    (book) => book.status.toLowerCase() === "finished"
  ).length;

  return (
    <nav className="bg-slate-800 shadow-lg border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">

        <div>
          <h1 className="text-3xl font-bold text-white">
            📚 Shelfie
          </h1>

          <p className="text-slate-400">
            Personal Reading Tracker
          </p>
        </div>

        <div className="flex gap-4 flex-wrap justify-center">

          <div className="bg-slate-700 px-4 py-2 rounded-lg">
            <p className="text-white font-semibold">
              Total
            </p>

            <p className="text-blue-400 text-xl">
              {books.length}
            </p>
          </div>

          <div className="bg-slate-700 px-4 py-2 rounded-lg">
            <p className="text-white font-semibold">
              Reading
            </p>

            <p className="text-yellow-400 text-xl">
              {reading}
            </p>
          </div>

          <div className="bg-slate-700 px-4 py-2 rounded-lg">
            <p className="text-white font-semibold">
              Finished
            </p>

            <p className="text-green-400 text-xl">
              {finished}
            </p>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;