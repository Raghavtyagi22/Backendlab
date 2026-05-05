const express = require("express");
const app = express();

app.use(express.json());

// Initial Data
let books = [
  { id: 1, title: "Atomic Habits", author: "James Clear", price: 499, inStock: true },
  { id: 2, title: "Deep Work", author: "Cal Newport", price: 399, inStock: true },
  { id: 3, title: "Ikigai", author: "Hector Garcia", price: 299, inStock: false },
  { id: 4, title: "The Alchemist", author: "Paulo Coelho", price: 350, inStock: true }
];

// GET all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET single book
app.get("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.status(200).json(book);
});

// POST new book
app.post("/books", (req, res) => {
  const { title, author, price, inStock } = req.body;

  if (!title || !author || price == null || inStock == null) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author,
    price,
    inStock
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update book
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const { title, author, price, inStock } = req.body;

  books[bookIndex] = {
    ...books[bookIndex],
    title: title ?? books[bookIndex].title,
    author: author ?? books[bookIndex].author,
    price: price ?? books[bookIndex].price,
    inStock: inStock ?? books[bookIndex].inStock
  };

  res.status(200).json(books[bookIndex]);
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.status(200).json({ message: "Book deleted", book: deletedBook[0] });
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 