import Book from "../models/Book.js";
import RareBook from "../models/RareBook.js";

const sampleBooks = [

    new Book(
        "Atomic Habits",
        "James Clear",
        "reading",
        5
    ),

    new Book(
        "Clean Code",
        "Robert C. Martin",
        "finished",
        5
    ),

    new Book(
        "Deep Work",
        "Cal Newport",
        "unread",
        4
    ),

    new Book(
        "The Pragmatic Programmer",
        "Andrew Hunt",
        "reading",
        5
    ),

    new RareBook(
        "The Hobbit",
        "J.R.R. Tolkien",
        "finished",
        5,
        50000
    ),

    new RareBook(
        "Harry Potter and the Philosopher's Stone",
        "J.K. Rowling",
        "finished",
        5,
        75000
    )

];

export default sampleBooks;