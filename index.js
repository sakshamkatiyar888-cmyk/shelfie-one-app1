import Book from "./models/Book.js";
import RareBook from "./models/RareBook.js";

import Library from "./library/Library.js";
import "./library/prototype.js";

import sampleBooks from "./data/sampleBooks.js";

const myLibrary = new Library();

// Sample books add karo
sampleBooks.forEach(book => myLibrary.addBook(book));

console.log("===== All Books =====");
console.log(myLibrary.getAllBooks());

console.log("===== Search =====");
console.log(myLibrary.searchBook("Atomic Habits"));

console.log("===== Statistics =====");
console.log(myLibrary.generateStats());

console.log("===== Mark Finished =====");
myLibrary.markAsFinished("Clean Code");
console.log(myLibrary.getAllBooks());

console.log("===== Remove Book =====");
myLibrary.removeBook("Atomic Habits");
console.log(myLibrary.getAllBooks());

console.log("===== Undo =====");
myLibrary.undo();
console.log(myLibrary.getAllBooks());