//Format Book Title
export function formatTitle(title) {
    return title
        .trim()
        .toLowerCase()
        .split(" ")
        .map(function (word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}
//Format Author Name
export function formatAuthor(author) {
    return author
        .trim()
        .split(" ")
        .map(function (word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}
//Generate Random Book ID
export function generateBookId() {
    return Math.floor(Math.random() * 1000000);
}
//Print Divider
export function printDivider() {
    console.log("----------------------------------------");
}
//Print Heading
export function printHeading(title) {

    printDivider();

    console.log(title.toUpperCase());

    printDivider();

}
//Current Date
export function getCurrentDate() {
    return new Date().toLocaleString();
}