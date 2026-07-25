import Book from "./Book.js";

class RareBook extends Book {

    constructor(
        title,
        author,
        status = "unread",
        rating = 0,
        estimatedValue = 0
    ) {

        super(title, author, status, rating);

        this.estimatedValue = estimatedValue;
    }

    displayValue() {
        console.log(`
Estimated Value : ₹${this.estimatedValue}
`);
    }

}

export default RareBook;