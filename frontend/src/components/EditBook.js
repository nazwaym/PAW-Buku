import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"; // ✅ tambah Link
import "../styles/style.css";

const EditBook = () => {
  const [judul, setJudul] = useState("");
  const [pengarang, setPengarang] = useState("");
  const [penerbit, setPenerbit] = useState("");
  const [tahunTerbit, setTahunTerbit] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [rak, setRak] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getBookById();
    }
  }, [id]);

  const getBookById = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/books/${id}`);
      const data = Array.isArray(response.data) ? response.data[0] : response.data;

      if (!data) return;

      setJudul(data.judul || "");
      setPengarang(data.pengarang || "");
      setPenerbit(data.penerbit || "");
      setTahunTerbit(data.tahunTerbit || "");
      setKategori(data.kategori || "");
      setStok(data.stok || "");
      setRak(data.rak || "");
    } catch (error) {
      console.error("Gagal ambil data buku:", error);
    }
  };

  const updateBook = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/books/${id}`, {
        judul,
        pengarang,
        penerbit,
        tahunTerbit: Number(tahunTerbit),
        kategori,
        stok: Number(stok),
        rak,
      });
      alert("✅ Data buku berhasil diperbarui!");
      navigate("/");
    } catch (error) {
      console.error("Error update:", error);
      alert("❌ Gagal memperbarui data buku!");
    }
  };

  const handleBack = () => {
    if (window.confirm("Yakin ingin kembali tanpa menyimpan perubahan?")) {
      navigate("/");
    }
  };

  return (
    <>
      {/* 🌷 Navbar */}
      <nav className="navbar">
        <h1>📚 Edit Buku</h1>
      </nav>

      {/* 🌸 Form Section */}
      <div className="container">
        <div className="form-card">
          <h2>Edit Data Buku</h2>

          <form onSubmit={updateBook}>
            <div className="form-group">
              <label>Judul Buku</label>
              <input
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Pengarang</label>
              <input
                type="text"
                value={pengarang}
                onChange={(e) => setPengarang(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Penerbit</label>
              <input
                type="text"
                value={penerbit}
                onChange={(e) => setPenerbit(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Tahun Terbit</label>
              <input
                type="number"
                value={tahunTerbit}
                onChange={(e) => setTahunTerbit(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Kategori</label>
              <input
                type="text"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Stok</label>
              <input
                type="number"
                value={stok}
                onChange={(e) => setStok(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Rak</label>
              <input
                type="text"
                value={rak}
                onChange={(e) => setRak(e.target.value)}
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="add-btn">
                💾 Update Buku
              </button>

              {/* 🌸 Tombol Kembali */}
              <Link to="/" className="back-btn">
                ⬅️ Kembali
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* 🌷 Footer */}
      <footer>
        Sistem Manajemen Buku – <b>BUPASTA</b>
      </footer>
    </>
  );
};

export default EditBook;
