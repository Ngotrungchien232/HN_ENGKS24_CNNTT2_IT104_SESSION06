"use strict";

class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    id;
    name;
    contact;
    status;
    lendedBooks = [];
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books = [];
    members = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Không có sách nào trong thư viện");
        }
        else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach(b => {
                console.log(`${b.id} - ${b.title} - ${b.author} - SL: ${b.stock} - ${b.status}`);
            });
        }
    }
}
// Test
const library = new Library();
const book1 = new Book(1, "Lập trình JS", "Nguyễn Văn A", 5, "Còn");
const book2 = new Book(2, "TypeScript cơ bản", "Trần Văn B", 2, "Còn");
const book3 = new Book(3, "OOP nâng cao", "Lê Văn C", 0, "Hết");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.showBooks();
