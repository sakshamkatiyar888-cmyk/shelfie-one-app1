import { createContext, useContext, useEffect, useState } from "react";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  // Library Books
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });

  // Search Input
  const [search, setSearch] = useState("");

  // API Search Results
  const [searchResults, setSearchResults] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save Library in LocalStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Add Book
  const addBook = (book) => {
    const alreadyExists = books.some(
      (item) =>
        item.title === book.title &&
        item.author === book.author
    );

    if (alreadyExists) {
      alert("Book already exists in your library.");
      return;
    }

    setBooks((prev) => [
      ...prev,
      {
        ...book,
        id: crypto.randomUUID(),
      },
    ]);
  };

  // Delete Book
  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  // Update Book
  const updateBook = (updatedBook) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
  };

  // Search Library
  const filteredBooks = books.filter((book) => {
    const keyword = search.toLowerCase();

    return (
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword)
    );
  });

  return (
    <BookContext.Provider
      value={{
        books,
        setBooks,

        filteredBooks,

        search,
        setSearch,

        searchResults,
        setSearchResults,

        loading,
        setLoading,

        error,
        setError,

        addBook,
        deleteBook,
        updateBook,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBooks = () => useContext(BookContext);