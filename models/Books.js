var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _Book_id, _Book_title, _Book_author, _Book_category, _Book_image, _Book_isAvailable;
export class Book {
    constructor(id, title, author, category, image, isAvailable) {
        _Book_id.set(this, void 0);
        _Book_title.set(this, void 0);
        _Book_author.set(this, void 0);
        _Book_category.set(this, void 0);
        _Book_image.set(this, void 0);
        _Book_isAvailable.set(this, void 0);
        __classPrivateFieldSet(this, _Book_id, id, "f");
        __classPrivateFieldSet(this, _Book_title, title, "f");
        __classPrivateFieldSet(this, _Book_author, author, "f");
        __classPrivateFieldSet(this, _Book_category, category, "f");
        __classPrivateFieldSet(this, _Book_image, image, "f");
        __classPrivateFieldSet(this, _Book_isAvailable, isAvailable, "f");
    }
    getId() { return __classPrivateFieldGet(this, _Book_id, "f"); }
    setId(id) { __classPrivateFieldSet(this, _Book_id, id, "f"); }
    getTitle() { return __classPrivateFieldGet(this, _Book_title, "f"); }
    setTitle(title) { __classPrivateFieldSet(this, _Book_title, title, "f"); }
    getAuthor() { return __classPrivateFieldGet(this, _Book_author, "f"); }
    setAuthor(author) { __classPrivateFieldSet(this, _Book_author, author, "f"); }
    getCategory() { return __classPrivateFieldGet(this, _Book_category, "f"); }
    setCategory(category) { __classPrivateFieldSet(this, _Book_category, category, "f"); }
    getImage() { return __classPrivateFieldGet(this, _Book_image, "f"); }
    setImage(image) { __classPrivateFieldSet(this, _Book_image, image, "f"); }
    getIsAvailable() { return __classPrivateFieldGet(this, _Book_isAvailable, "f"); }
    setIsAvailable(isAvailable) { __classPrivateFieldSet(this, _Book_isAvailable, isAvailable, "f"); }
    displayInfo() {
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
_Book_id = new WeakMap(), _Book_title = new WeakMap(), _Book_author = new WeakMap(), _Book_category = new WeakMap(), _Book_image = new WeakMap(), _Book_isAvailable = new WeakMap();
