import Library from "../src/library.js";
import User from "../src/user.js";

describe("Library Management", () => {
  let library;
  let user;

  beforeEach(() => {
    library = new Library();
    user = new User("Gayatri");
  });

  test("Story 1: View books in library", () => {
    expect(library.viewBooks()).toEqual([]); // empty
    library.addBook("JavaScript Basics", 2);
    expect(library.viewBooks().length).toBe(1);
  });

  test("Story 2: Borrow a book (limit 2)", () => {
    library.addBook("JS", 1);
    library.borrowBook(user, "JS");
    expect(user.borrowedBooks).toContain("JS");
    expect(library.viewBooks()[0].copies).toBe(0);
  });

  test("Story 2: Borrowing limit check", () => {
    library.addBook("Book1", 1);
    library.addBook("Book2", 1);
    library.addBook("Book3", 1);

    library.borrowBook(user, "Book1");
    library.borrowBook(user, "Book2");
    expect(() => library.borrowBook(user, "Book3")).toThrow("Borrowing limit reached");
  });

  test("Story 3: Borrow one copy from multiple", () => {
    library.addBook("Python", 2);
    library.borrowBook(user, "Python");
    expect(user.borrowedBooks).toContain("Python");
    expect(library.books["Python"].copies).toBe(1);
  });

  test("Story 4: Return books", () => {
    library.addBook("C++", 1);
    library.borrowBook(user, "C++");
    library.returnBook(user, "C++");

    expect(user.borrowedBooks.length).toBe(0);
    expect(library.books["C++"].copies).toBe(1);
  });
});
