import { Book } from "./Books.js";

export class ReferenceBook extends Book {
    #locationCode: string;
    constructor(currentId: number, title: string, author: string, category: string, image: string, isAvailable: boolean, locationCode: string) {
        super(currentId, title, author, category, image, isAvailable)
        this.#locationCode = locationCode;
    }
    getlocationCode(): string { return this.#locationCode; }
    setLocationCode(locationCode: string): void { this.#locationCode = locationCode; }

    displayInfo(): string {
        return `
    ${super.displayInfo()}
    <button class="show-btn btn-style" data-id="${this.getId()}">More Info</button>
    <p class="location-info" style="display: none;">Location: ${this.getlocationCode()}</p>
    `;
    }

}

