class Book {
    constructor(title, author, status = "unread", rating = 0) {

        const validStatus = ["unread", "reading", "finished"];

        if (!validStatus.includes(status)) {
            throw new Error("Status must be 'unread', 'reading', or 'finished'");
        }

        if (rating < 0 || rating > 5) {
            throw new Error("Rating must be between 0 and 5");
        }

        this.title = title;
        this.author = author;
        this.status = status;
        this.rating = rating;
    }

    markAsReading() {
        this.status = "reading";
    }

    markAsFinished() {
        this.status = "finished";
    }

    markAsUnread() {
        this.status = "unread";
    }

    updateRating(rating) {
        if (rating < 0 || rating > 5) {
            throw new Error("Rating must be between 0 and 5");
        }

        this.rating = rating;
    }

    displayInfo() {
        console.log(`
Title  : ${this.title}
Author : ${this.author}
Status : ${this.status}
Rating : ${this.rating}
`);
    }
}

export default Book;