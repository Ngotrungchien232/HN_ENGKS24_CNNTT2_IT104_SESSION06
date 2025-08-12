class Book {
    constructor(
        public id: number,
        public title: string,
        public author: string,
        public stock: number,
        public status: string
    ) {}
}

class Member {
    public lendedBooks: LendedBook[] = [];
    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public status: string
    ) {}
}

class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: string
    ) {}
}

class Library {
    public books: Book[] = [];
    public members: Member[] = [];

    addBook(book: Book) {
        this.books.push(book);
    }

    showBooks() {
        if (this.books.length === 0) {
            console.log("Không có sách nào trong thư viện");
        } else {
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
