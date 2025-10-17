import Book from "../models/BookModel.js";

// GET /books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().exec();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /books/:id
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).exec();
    if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /books
export const createBook = async (req, res) => {
  const book = new Book(req.body);
  try {
    const saved = await book.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /books/:id

export const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// DELETE /books/:id
export const deleteBook = async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id).exec();
    if (!deleted) return res.status(404).json({ message: "Buku tidak ditemukan" });
    res.status(200).json({ message: "Buku dihapus" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
