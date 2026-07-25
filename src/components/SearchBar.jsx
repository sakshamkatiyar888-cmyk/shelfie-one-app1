import { useBooks } from "../context/BookContext";

function SearchBar() {
  const { search, setSearch } = useBooks();

  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="🔍 Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none"
      />
    </div>
  );
}

export default SearchBar;