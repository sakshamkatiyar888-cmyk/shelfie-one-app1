import Book from "../../models/Book";
import Library from "../../library/Library";

const library = new Library();

const libraryService = {
  getAllBooks() {
    return library.getAllBooks();
  },

  addBook(bookData) {
    const book = new Book(
      bookData.title,
      bookData.author,
      bookData.status,
      bookData.rating
    );

    library.addBook(book);
    return library.getAllBooks();
  },

  removeBook(title) {
    library.removeBook(title);
    return library.getAllBooks();
  },

  searchBook(title) {
    return library.searchBook(title);
  },

  markAsFinished(title) {
    library.markAsFinished(title);
    return library.getAllBooks();
  },

  getBooksByStatus(status) {
    return library.getBooksByStatus(status);
  },

  sortByTitle() {
    return library.sortByTitle();
  },

  undo() {
    library.undo();
    return library.getAllBooks();
  },

  getStats() {
    return library.generateStats();
  }
};

export default libraryService;