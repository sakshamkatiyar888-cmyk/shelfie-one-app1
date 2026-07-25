import Library from "./Library.js";
//Merge Two Libraries

Library.prototype.mergeWith = function (otherLibrary) {

    // Check valid Library object
    if (!(otherLibrary instanceof Library)) {
        console.log("Invalid Library.");
        return;
    }

    // Current library books
    const currentBooks = this.getAllBooks();

    // Other library books
    const otherBooks = otherLibrary.getAllBooks();

    // Existing titles
    const existingTitles = new Set(
        currentBooks.map(function (book) {
            return book.title.toLowerCase();
        })
    );

    // Add only unique books
    otherBooks.forEach(function (book) {

        if (!existingTitles.has(book.title.toLowerCase())) {

            this.addBook(book);

            existingTitles.add(book.title.toLowerCase());

        }

    }, this);

    console.log("Libraries merged successfully.");

};

//Display Complete Library

Library.prototype.displayLibrary = function () {

    const books = this.getAllBooks();

    if (books.length === 0) {

        console.log("Library is Empty.");

        return;

    }

    console.log("\n========== LIBRARY ==========\n");

    books.forEach(function (book, index) {

        console.log(`${index + 1}.`);

        if (typeof book.displayInfo === "function") {
            book.displayInfo();
        } else {
            console.log(book);
        }

    });

};

//Total Books
Library.prototype.totalBooks = function () {

    return this.getAllBooks().length;

};

export default Library;