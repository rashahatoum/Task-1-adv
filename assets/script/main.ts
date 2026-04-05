import { Book } from "../../models/Books.js";
import { ReferenceBook } from "../../models/ReferenceBook.js";
import { Library } from "../../models/Library.js";

document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn") as HTMLButtonElement;
    const navMenu = document.querySelector(".navMenu") as HTMLElement;
    const bookName = document.querySelector("#bookName") as HTMLInputElement;
    const bookAuthor = document.querySelector("#bookAuthor") as HTMLInputElement;
    const bookCategory = document.querySelector("#bookCategory") as HTMLSelectElement;
    const bookImage = document.querySelector("#bookImage") as HTMLInputElement;
    const isAvailable = document.querySelector("#isAvailable") as HTMLInputElement;
    const container = document.querySelector("#booksContainer") as HTMLElement;
    const addForm = document.querySelector("#addForm") as HTMLFormElement;
    const locationCode = document.querySelector("#locationCode") as HTMLInputElement
    const searchInput = document.querySelector("#searchInput") as HTMLInputElement;
    const searchBtn = document.querySelector(".search-btn") as HTMLButtonElement;
    const categoryFilter = document.querySelector("#categoryFilter") as HTMLSelectElement;
    const openBtns = document.querySelectorAll(".open-form") as NodeListOf<HTMLButtonElement>;
    const closeBtn = document.getElementById("closeBtn") as HTMLButtonElement;
    const FormWindow = document.getElementById("FormWindow") as HTMLElement;

    //زر navBar
    menuBtn?.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });


    // فتح الفورم
    openBtns?.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            FormWindow.classList.add("active");
        });
    });

    // اغلاق الفورم
    closeBtn?.addEventListener("click", () => {
        FormWindow.classList.remove("active");
    });

    FormWindow?.addEventListener("click", (e) => {
        if (e.target === FormWindow) {
            FormWindow.classList.remove("active");
        }
    });


    const updateLibrary = new Library();

    // الكتب الافتراضية
    const defaultBook1 = new Book(
        Date.now(),
        "The Great Gatsby",
        "F. Scott Fitzgerald",
        "Novels",
        "https://covers.libro.fm/9782291974604_1120.jpg",
        true
    );


    const defaultBook2 = new ReferenceBook(
        Date.now() + 1,
        "Harry Potter",
        "J. K. Rowling",
        "Novels",
        "https://m.media-amazon.com/images/I/914pEgyd14L._SL1500_.jpg",
        false,
        "Shelf 2A"
    );

    const defaultBook3 = new Book(
        Date.now() + 2,
        "A Brief History of Time",
        "Stephen Hawking",
        "Science",
        "https://m.media-amazon.com/images/I/91FhzxVyzZL._SL1500_.jpg",
        true,
    );

    updateLibrary.addBook(defaultBook1);
    updateLibrary.addBook(defaultBook2);
    updateLibrary.addBook(defaultBook3);

    addForm?.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = bookName.value;
        const author = bookAuthor.value;
        const category = bookCategory.value;
        const image = bookImage.value;
        const available = isAvailable.checked;
        const locationCodeInput = locationCode.value.trim();

        let book: Book;
        if (locationCodeInput) {
            book = new ReferenceBook(Date.now(), title, author, category, image, available, locationCodeInput);
        } else {
            book = new Book(Date.now(), title, author, category, image, available);
        }

        updateLibrary.addBook(book);

        renderBooks(updateLibrary.getBooks());
        addForm.reset();
    });

    function renderBooks(books: Book[]) {
        container.innerHTML = "";
        books.forEach((book) => {
            const card = document.createElement("div");
            card.className = "book-card";
            card.id = `book-${book.getId()}`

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



    container?.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        const id = Number(target.dataset.id);

        if (target.classList.contains("toggle-btn")) {
            console.log("Toggle ID:", id);
            updateLibrary.toggleAvailability(id);
            filtersResult();
        }

        if (target.classList.contains("delete-btn")) {
            console.log("Delete ID:", id);
            updateLibrary.removeBook(id);
            filtersResult();
        }

        if (target.classList.contains("show-btn")) {
            const showInfo = document.getElementById(`book-${id}`)?.querySelector(".location-info") as HTMLElement;
            if (showInfo) {
                showInfo.style.display = showInfo.style.display === "none" ? "block" : "none";
            }
        }

    });

    let searchKey:string = "";
    let selectedCategory:string ="";

    searchBtn?.addEventListener("click", () => {
        searchKey = searchInput.value.trim().toLowerCase();
        selectedCategory = categoryFilter.value;

        filtersResult()
    });

    function filtersResult(){
        let results = updateLibrary.searchBooks(searchKey);
        results = updateLibrary.filterByCategory(selectedCategory, results);

        renderBooks(results);
    }

    renderBooks(updateLibrary.getBooks());

})