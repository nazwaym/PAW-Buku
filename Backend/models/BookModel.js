import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  pengarang: { type: String, required: true },
  penerbit: { type: String, required: true },
  tahunTerbit: { type: Number, required: true },
  kategori: { type: String, required: true },
  stok: { type: Number, required: true, default: 1 },
  rak: { type: String },
}, { timestamps: true });

const Book = mongoose.model("Book", bookSchema);
export default Book;
