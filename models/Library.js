import { Book } from "./Books.js";
export class Library {
    constructor() {
        //إضافة
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    // قلب الحالة (متوفر - غير متوفر)
    ToggleAvailablility(id) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setIsAvailable(!book.getIsAvailable());
        }
    }
    // الحذف
    removeBook(id) {
        this.books = this.books.filter(book => book.getId() !== id);
    }
    // البحث
    searchBooks(searchKey) {
        return this.books.filter(book => book.getTitle().toLowerCase().includes(searchKey) ||
            book.getAuthor().toLowerCase().includes(searchKey));
    }
    //الفلترة
    filterByCategory(category, books) {
        if (category === "")
            return books;
        return books.filter(book => book.getCategory() === category);
    }
}
