export default class User {
  constructor(name) {
    this.name = name;
    this.borrowedBooks = [];
    this.borrowLimit = 2;
  }

  canBorrow() {
    return this.borrowedBooks.length < this.borrowLimit;
  }
}
