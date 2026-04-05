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
var _ReferenceBook_locationCode;
import { Book } from "./Books.js";
export class ReferenceBook extends Book {
    constructor(currentId, title, author, category, image, isAvailable, locationCode) {
        super(currentId, title, author, category, image, isAvailable);
        _ReferenceBook_locationCode.set(this, void 0);
        __classPrivateFieldSet(this, _ReferenceBook_locationCode, locationCode, "f");
    }
    getlocationCode() { return __classPrivateFieldGet(this, _ReferenceBook_locationCode, "f"); }
    setLocationCode(locationCode) { __classPrivateFieldSet(this, _ReferenceBook_locationCode, locationCode, "f"); }
    displayInfo() {
        return `
    ${super.displayInfo()}
    <button class="show-btn btn-style" data-id="${this.getId()}">More Info</button>
    <p class="location-info" style="display: none;">Location: ${this.getlocationCode()}</p>
    `;
    }
}
_ReferenceBook_locationCode = new WeakMap();
