# Library Management System

A simple library management system built with **TypeScript**, **HTML**, and **CSS** using Object-Oriented Programming (OOP) concepts. No external libraries were used.

## Features

- Display books as cards (title, author, category, availability)
- Search books by title or author
- Filter books by category using a dropdown
- Toggle book availability (Available / Not Available)
- Add and delete books
- Reference books with location code info

## OOP Concepts Used

- **Classes**: `Book`, `Library`, `ReferenceBook`
- **Encapsulation**: All properties are private (`#`) with getters and setters
- **Inheritance**: `ReferenceBook` extends `Book` and adds `locationCode`
- **Polymorphism**: `displayInfo()` is overridden in `ReferenceBook`
- **Abstraction**: Properties are accessed only through methods, not directly

## Project Structure

```
index.html              → Main HTML page
assets/
  css/style.css         → Styles
  script/main.ts        → Main app logic
models/
  Books.ts              → Book class
  Library.ts            → Library class
  ReferenceBook.ts      → ReferenceBook class (extends Book)
```

## How to Run

1. Compile TypeScript files: `tsc`
2. Open `index.html` in a browser
