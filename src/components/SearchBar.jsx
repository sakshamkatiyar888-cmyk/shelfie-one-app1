import { useEffect, useRef, useState, useContext } from "react";
import { BookContext } from "../context/BookContext";

function SearchBar() {
  const { setSearchResults } = useContext(BookContext);

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef(null);
  const controllerRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (query.trim().length < 3) {
      setSearchResults([]);
      setError("");

      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      return;
    }

    const timer = setTimeout(() => {
      fetchBooks(query);
    }, 500);

    return () => {
      clearTimeout(timer);

      if (controllerRef.current) {
        controllerRef.current.abort();
      }
    };
  }, [query]);

  async function fetchBooks(searchQuery) {
    try {
      setLoading(true);
      setError("");

      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      controllerRef.current = new AbortController();

      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          searchQuery
        )}`,
        {
          signal: controllerRef.current.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }

      const data = await response.json();

      if (!data.docs || data.docs.length === 0) {
        setSearchResults([]);
        setError("No books found.");
        return;
      }

      const books = data.docs.slice(0, 20).map((book) => ({
        id: book.key,
        title: book.title || "No Title",
        author: book.author_name?.[0] || "Unknown Author",
        status: "Unread",
        rating: 0,
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : "",
      }));

      setSearchResults(books);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="search-container">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search Books..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-700
        text-white placeholder:text-slate-400 border
        border-slate-600 focus:outline-none focus:rinf-2 focus:ring-blue-500"
      />

      {loading && <p>Searching...</p>}

      {error && <p>{error}</p>}
    </div>
  );
}

export default SearchBar;