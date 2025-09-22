import Book from "./book.js";

export default class Library {
  constructor() {
    this.books = {};
  }

  addBook(title, copies = 1) {
    if (!this.books[title]) {
      this.books[title] = { title, copies };
    } else {
      this.books[title].copies += copies;
    }
  }

  viewBooks() {
    return Object.values(this.books).filter(book => book.copies > 0);
  }

  borrowBook(user, title) {
    const book = this.books[title];

    if (!book || book.copies === 0) {
      throw new Error("Book not available");
    }
    if (!user.canBorrow()) {
      throw new Error("Borrowing limit reached");
    }
    if (user.borrowedBooks.includes(title)) {
      throw new Error("User already borrowed this book");
    }

    user.borrowedBooks.push(title);
    book.copies -= 1;
  }

  returnBook(user, title) {
    if (!user.borrowedBooks.includes(title)) {
      throw new Error("Book not borrowed by user");
    }
    user.borrowedBooks = user.borrowedBooks.filter(b => b !== title);
    this.books[title].copies += 1;
  }
}
