import express from "express";
import {
    createBook,
    deleteBook,
    getBookById,
    getBooks,
    updateBook
} from "../controllers/BookController.js";

const router = express.Router();

router.get("/books", getBooks);
router.get("/books/:id", getBookById);
router.post("/books", createBook);
router.patch("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

export default router;
