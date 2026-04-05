import { Book } from "../../models/Books.js";
import { ReferenceBook } from "../../models/ReferenceBook.js";
import { Library } from "../../models/Library.js";
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn");
    const navMenu = document.querySelector(".navMenu");
    const bookName = document.querySelector("#bookName");
    const bookAuthor = document.querySelector("#bookAuthor");
    const bookCategory = document.querySelector("#bookCategory");
    const bookImage = document.querySelector("#bookImage");
    const isAvailable = document.querySelector("#isAvailable");
    const container = document.querySelector("#booksContainer");
    const addForm = document.querySelector("#addForm");
    const locationCode = document.querySelector("#locationCode");
    const searchInput = document.querySelector("#searchInput");
    const searchBtn = document.querySelector(".search-btn");
    const categoryFilter = document.querySelector("#categoryFilter");
    const openBtns = document.querySelectorAll(".open-form");
    const closeBtn = document.getElementById("closeBtn");
    const FormWindow = document.getElementById("FormWindow");
    //زر navBar
    menuBtn === null || menuBtn === void 0 ? void 0 : menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
    // فتح الفورم
    openBtns === null || openBtns === void 0 ? void 0 : openBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            FormWindow.classList.add("active");
        });
    });
    // اغلاق الفورم
    closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => {
        FormWindow.classList.remove("active");
    });
    FormWindow === null || FormWindow === void 0 ? void 0 : FormWindow.addEventListener("click", (e) => {
        if (e.target === FormWindow) {
            FormWindow.classList.remove("active");
        }
    });
    const updateLibrary = new Library();
    // الكتب الافتراضية
    const defaultBook1 = new Book(Date.now(), "The Great Gatsby", "F. Scott Fitzgerald", "Novels", "https://covers.libro.fm/9782291974604_1120.jpg", true);
    const defaultBook2 = new ReferenceBook(Date.now() + 1, "Harry Potter", "J. K. Rowling", "Novels", "https://m.media-amazon.com/images/I/914pEgyd14L._SL1500_.jpg", false, "Shelf 2A");
    const defaultBook3 = new Book(Date.now() + 2, "A Brief History of Time", "Stephen Hawking", "Science", "https://m.media-amazon.com/images/I/91FhzxVyzZL._SL1500_.jpg", true);
    updateLibrary.addBook(defaultBook1);
    updateLibrary.addBook(defaultBook2);
    updateLibrary.addBook(defaultBook3);
    addForm === null || addForm === void 0 ? void 0 : addForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = bookName.value;
        const author = bookAuthor.value;
        const category = bookCategory.value;
        const image = bookImage.value;
        const available = isAvailable.checked;
        const locationCodeInput = locationCode.value.trim();
        let book;
        if (locationCodeInput) {
            book = new ReferenceBook(Date.now(), title, author, category, image, available, locationCodeInput);
        }
        else {
            book = new Book(Date.now(), title, author, category, image, available);
        }
        updateLibrary.addBook(book);
        renderBooks(updateLibrary.books);
        addForm.reset();
    });
    function renderBooks(books) {
        container.innerHTML = "";
        books.forEach((book) => {
            const card = document.createElement("div");
            card.className = "book-card";
            card.id = `book-${book.getId()}`;
            card.innerHTML = `
            ${book.displayInfo()}
            <div class="card-btn">
            <button class="toggle-btn btn-style" data-id="${book.getId()}">Edit Availability</button>
            <button class="delete-btn btn-style" data-id="${book.getId()}">Delete</button>
            </div>
            `;
            container.appendChild(card);
        });
    }
    container === null || container === void 0 ? void 0 : container.addEventListener("click", (e) => {
        var _a;
        const target = e.target;
        const id = Number(target.dataset.id);
        if (target.classList.contains("toggle-btn")) {
            console.log("Toggle ID:", id);
            updateLibrary.ToggleAvailablility(id);
            filtersResult();
        }
        if (target.classList.contains("delete-btn")) {
            console.log("Delete ID:", id);
            updateLibrary.removeBook(id);
            filtersResult();
        }
        if (target.classList.contains("show-btn")) {
            const showInfo = (_a = document.getElementById(`book-${id}`)) === null || _a === void 0 ? void 0 : _a.querySelector(".location-info");
            if (showInfo) {
                showInfo.style.display = showInfo.style.display === "none" ? "block" : "none";
            }
        }
    });
    let searchKey = "";
    let selectedCategory = "";
    searchBtn === null || searchBtn === void 0 ? void 0 : searchBtn.addEventListener("click", () => {
        searchKey = searchInput.value.trim().toLowerCase();
        selectedCategory = categoryFilter.value;
        filtersResult();
    });
    function filtersResult() {
        let results = updateLibrary.searchBooks(searchKey);
        results = updateLibrary.filterByCategory(selectedCategory, results);
        renderBooks(results);
    }
    renderBooks(updateLibrary.books);
});
