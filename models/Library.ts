import { Book } from "./Books.js";

export class Library {

   //إضافة
    #books: Book[] = [];
    getBooks(): Book[] { return this.#books; }

    addBook(book: Book) {
        this.#books.push(book);
    }

    // قلب الحالة (متوفر - غير متوفر)
    toggleAvailability(id: number) {
        const book = this.#books.find(b => b.getId() === id);
        if (book) {
            book.setIsAvailable(!book.getIsAvailable());
        }
    }

    // الحذف
    removeBook(id: number) {
        this.#books = this.#books.filter(book => book.getId() !== id);
    }

    // البحث
    searchBooks(searchKey: string): Book[] {
        return this.#books.filter(book =>
            book.getTitle().toLowerCase().includes(searchKey) ||
            book.getAuthor().toLowerCase().includes(searchKey)
        );
    }

    //الفلترة
    filterByCategory(category: string, books: Book[]): Book[] {
        if (category === "") return books;

        return books.filter(book =>
            book.getCategory() === category
        );
    }

}
