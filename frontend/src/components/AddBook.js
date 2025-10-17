import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";

const AddBook = () => {
  const [judul, setJudul] = useState("");
  const [pengarang, setPengarang] = useState("");
  const [penerbit, setPenerbit] = useState("");
  const [tahunTerbit, setTahunTerbit] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [rak, setRak] = useState("");
  const navigate = useNavigate();

  const saveBook = async (e) => {
  e.preventDefault();

  // Validasi manual biar user tahu kalau belum lengkap
  if (!judul || !pengarang || !penerbit || !tahunTerbit || !kategori || !stok || !rak) {
    alert("⚠️ Mohon lengkapi semua data sebelum menyimpan!");
    return;
  }

  try {
    await axios.post("http://localhost:5000/books", {
      judul,
      pengarang,
      penerbit,
      tahunTerbit: Number(tahunTerbit),
      kategori,
      stok: Number(stok),
      rak,
    });

    alert("✅ Data buku berhasil ditambahkan!");
    navigate("/"); // pindah halaman hanya kalau berhasil
  } catch (error) {
    console.error("Gagal menambah buku:", error);
    alert("❌ Terjadi kesalahan saat menambahkan buku. Coba lagi nanti.");
  }
};
  return (
    <>
      <nav className="navbar">
        <h1>📚 Tambah Buku</h1>
        <button className="nav-btn" onClick={() => navigate("/")}>
          ← Kembali
        </button>
      </nav>

      <div className="container">
        <div className="form-card">
          <h2>Form Tambah Buku Baru</h2>
          <form onSubmit={saveBook}>
            <div className="form-group">
              <label>Judul Buku</label>
              <input
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                required
                placeholder="Masukkan judul buku"
              />
            </div>

            <div className="form-group">
              <label>Pengarang</label>
              <input
                type="text"
                value={pengarang}
                onChange={(e) => setPengarang(e.target.value)}
                required
                placeholder="Masukkan nama pengarang"
              />
            </div>

            <div className="form-group">
              <label>Penerbit</label>
              <input
                type="text"
                value={penerbit}
                onChange={(e) => setPenerbit(e.target.value)}
                required
                placeholder="Masukkan nama penerbit"
              />
            </div>

            <div className="form-group">
              <label>Tahun Terbit</label>
              <input
                type="number"
                value={tahunTerbit}
                onChange={(e) => setTahunTerbit(e.target.value)}
                required
                placeholder="Contoh: 2025"
              />
            </div>

            <div className="form-group">
              <label>Kategori</label>
              <input
                type="text"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                required
                placeholder="Contoh: Fiksi, Edukasi, Novel"
              />
            </div>

            <div className="form-group">
              <label>Stok</label>
              <input
                type="number"
                value={stok}
                onChange={(e) => setStok(e.target.value)}
                required
                placeholder="Jumlah stok buku"
              />
            </div>

            <div className="form-group">
              <label>Rak</label>
              <input
                type="text"
                value={rak}
                onChange={(e) => setRak(e.target.value)}
                required
                placeholder="Contoh: A1, B3, C2"
              />
            </div>

            <button type="submit" className="add-btn">
              💾 Simpan Buku
            </button>
          </form>
        </div>
      </div>

      <footer>
        Sistem Manajemen Buku – <b>Nazwa Yulianti</b>
      </footer>
    </>
  );
};

export default AddBook;
