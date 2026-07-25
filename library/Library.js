function Library() {
    let books = [];
    let history = [];

    function saveState() {
        history.push(structuredClone(books));
    }

    this.getAllTitles = function () {
        return books.map(book => book.title);
    };

    this.addBook = function (book) {

        const validStatus = ["unread", "reading", "finished"];

        if (book.rating < 1 || book.rating > 5) {
            console.log("Rating must be between 1 and 5.");
            return;
        }

        if (!validStatus.includes(book.status.toLowerCase())) {
            console.log("Invalid Status.");
            return;
        }

        const exists = books.some(function (b) {
            return b.title.toLowerCase() === book.title.toLowerCase();
        });

        if (exists) {
            console.log("Book already exists.");
            return;
        }

        saveState();

        books.push(book);

        console.log("Book Added Successfully.");
    };

    this.removeBook = function (title) {

        const exists = books.some(function (book) {
            return book.title.toLowerCase() === title.toLowerCase();
        });

        if (!exists) {
            console.log("Book Not Found.");
            return;
        }

        saveState();

        books = books.filter(function (book) {
            return book.title.toLowerCase() !== title.toLowerCase();
        });

        console.log("🗑 Book Removed Successfully.");
    };

    this.searchBook = function (title) {

        const book = books.find(function (book) {
            return book.title.toLowerCase() === title.toLowerCase();
        });

        if (!book) {
            console.log("Book Not Found.");
            return null;
        }

        return book;
    };

    this.sortByTitle = function () {

        return [...books].sort(function (a, b) {

            return a.title.localeCompare(
                b.title,
                undefined,
                { sensitivity: "base" }
            );

        });

    };

    this.markAsFinished = function (title) {

        const book = books.find(function (b) {
            return b.title.toLowerCase() === title.toLowerCase();
        });

        if (!book) {
            console.log("Book Not Found.");
            return;
        }

        if (book.status.toLowerCase() === "finished") {
            console.log("Book is already finished.");
            return;
        }

        saveState();

        book.status="finished";

        console.log("Book Marked as Finished.");
    };

    this.getBooksByStatus = function (status) {

        const validStatus = ["unread", "reading", "finished"];

        if (!validStatus.includes(status.toLowerCase())) {
            console.log("Invalid Status. Use: unread, reading, or finished.");
            return [];
        }

        return books.filter(function (book) {
            return book.status.toLowerCase() === status.toLowerCase();
        });

    };

    this.getAllBooks = function () {
        return [...books];
    };

    this.undo = function () {

        if (history.length === 0) {
            console.log("Nothing to Undo.");
            return;
        }

        books = history.pop();

        console.log("Undo Successful.");
    };

    this.generateStats = function () {

        const totalBooks = books.length;

        if (totalBooks === 0) {
            return {
                totalBooks: 0,
                avgRating: 0,
                finishedBooks: 0,
                highestRatedBook: null,
                statusCount: {}
            };
        }

        const totalRating = books.reduce(function (sum, book) {
            return sum + book.rating;
        }, 0);

        const avgRating = totalRating / totalBooks;

        const statusCount = books.reduce(function (counts, book) {
            counts[book.status] = (counts[book.status] || 0) + 1;
            return counts;
        }, {});

        const finishedBooks = books.filter(function (book) {
            return book.status.toLowerCase() === "finished";
        }).length;

        const highestRatedBook = books.reduce(function (best, book) {
            return book.rating > best.rating ? book : best;
        });

        return {
            totalBooks,
            avgRating: Number(avgRating.toFixed(2)),
            finishedBooks,
            highestRatedBook,
            statusCount
        };
    };

}
export default Library;