export class Book {
    #id: number;
    #title: string;
    #author: string;
    #category: string;
    #image: string;
    #isAvailable: boolean;

    constructor(id: number, title: string, author: string, category: string, image: string, isAvailable: boolean) {
        this.#id = id;
        this.#title = title;
        this.#author = author;
        this.#category = category;
        this.#image = image;
        this.#isAvailable = isAvailable;
    }


    getId(): number { return this.#id; }
    setId(id: number): void { this.#id = id; }

    getTitle(): string { return this.#title; }
    setTitle(title: string): void { this.#title = title; }

    getAuthor(): string { return this.#author; }
    setAuthor(author: string): void { this.#author = author; }

    getCategory(): string { return this.#category; }
    setCategory(category: string): void { this.#category = category; }

    getImage(): string { return this.#image; }
    setImage(image: string): void { this.#image = image; }

    getIsAvailable(): boolean { return this.#isAvailable; }
    setIsAvailable(isAvailable: boolean): void { this.#isAvailable = isAvailable; }


    displayInfo(): string {
        return `
        <div class="book-info">
        <img src="${this.getImage()}" class="book-image">
        <h3>${this.getTitle()}</h3>
        <p>Author: ${this.getAuthor()}</p>
        <p>Category: ${this.getCategory()}</p>
        <p class="${this.getIsAvailable() ? "Available" : "notAvailable"}">Status: ${this.getIsAvailable() ? "Available" : "Not Available"}</p>
        </div>
    `;
    }
}