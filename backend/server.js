const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Book = require("./models/Book");
require('dotenv').config();
const MONGO_URI = process.env.MONGO_URI;
const port=process.env.PORT 

const app = express();
app.use(cors());

app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch books" });
  }
});

app.get("/api/books/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: "Invalid book id" });
  }
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
  })
  .catch((err) => console.log("MongoDB connection failed:", err.message));
