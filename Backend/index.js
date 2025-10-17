import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import bookRoute from "./routes/BookRoute.js"; // sesuaikan path

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/db_perpustakaan", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("Database Connected..."))
  .catch(err => console.error("DB connection error:", err));

app.use(cors());
app.use(express.json());

// gunakan route books
app.use(bookRoute);

// error handling sederhana (opsional)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
