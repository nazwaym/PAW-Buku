import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/style.css";

const BookList = () => {
  const [books, setBooks] = useState([]);
  

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {
    try {
      const response = await axios.get("http://localhost:5000/books");
      setBooks(response.data);
    } catch (error) {
      console.log("Gagal memuat data buku:", error);
    }
  };

  // hapus buku berdasarkan ID
  const deleteBook = async (id) => {
  // Tambahkan konfirmasi sebelum menghapus
  const confirmDelete = window.confirm("Yakin ingin menghapus buku ini?");
  if (!confirmDelete) return;

  try {
    await axios.delete(`http://localhost:5000/books/${id}`);
    alert("✅ Buku berhasil dihapus!");
    getBooks(); // Refresh daftar buku tanpa reload
  } catch (error) {
    console.log("❌ Gagal menghapus buku:", error);
    alert("Terjadi kesalahan saat menghapus buku.");
  }
};


  return (
    <>
      {/* 🌷 Navbar */}
      <nav className="navbar">
        <h1>📚 Daftar Buku</h1>
        <Link to="/add" className="nav-btn">
          + Tambah Buku
        </Link>
      </nav>

      {/* 🌼 Container */}
      <div className="container">
        <div className="table-card">
          <table className="book-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Judul</th>
                <th>Pengarang</th>
                <th>Penerbit</th>
                <th>Tahun</th>
                <th>Kategori</th>
                <th>Stok</th>
                <th>Rak</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {books.length > 0 ? (
                books.map((book, index) => (
                  <tr key={book.id}>
                    <td>{index + 1}</td>
                    <td>{book.judul}</td>
                    <td>{book.pengarang}</td>
                    <td>{book.penerbit}</td>
                    <td>{book.tahunTerbit}</td>
                    <td>{book.kategori}</td>
                    <td>{book.stok}</td>
                    <td>{book.rak}</td>
                    <td className="aksi-btn">
                      <Link to={`/edit/${book._id}`} className="edit-btn">✏️ Edit</Link>
                     <button
  onClick={() => deleteBook(book._id)}
  className="delete-btn"
>
  🗑️ Hapus
</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="no-data">
                    Tidak ada data buku 😢
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <footer>
        Sistem Manajemen Buku – <b>Nazwa Yulianti-1237050007</b>
      </footer>
    </>
  );
};

export default BookList;
