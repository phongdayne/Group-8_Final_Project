import { useState } from "react";
import { createMovie } from "../services/movieService";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddMovie() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    genre: "",
    releaseYear: "",
    image: "",
    price: "",
    minimumAge: "",
    type: "single",
    isNew: false,
    isFeatured: false,
    hotCategory: "none"
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createMovie({
        ...form,
        releaseYear: Number(form.releaseYear),
        price: Number(form.price),
        minimumAge: Number(form.minimumAge)
      });

      navigate("/movies");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating movie");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="card shadow border-0">
          <div className="card-body p-4">
            <h2 className="mb-4">Add Movie</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  className="form-control"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Genre</label>
                <input
                  className="form-control"
                  value={form.genre}
                  onChange={(e) => setForm({ ...form, genre: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Release Year</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.releaseYear}
                  onChange={(e) => setForm({ ...form, releaseYear: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  className="form-control"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Minimum Age</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.minimumAge}
                  onChange={(e) => setForm({ ...form, minimumAge: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Type</label>
                <select
                  className="form-select"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="single">Phim lẻ</option>
                  <option value="series">Phim bộ</option>
                </select>
              </div>

              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={form.isNew}
                  onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                />
                <label className="form-check-label">Phim mới</label>
              </div>

              <div className="mb-3">
                <label className="form-label">Hot Category</label>
                <select
                  className="form-select"
                  value={form.hotCategory}
                  onChange={(e) => setForm({ ...form, hotCategory: e.target.value })}
                >
                  <option value="none">Không</option>
                  <option value="day">Hot ngày</option>
                  <option value="week">Hot tuần</option>
                  <option value="month">Hot tháng</option>
                  <option value="year">Hot năm</option>
                </select>
              </div>

              <button type="submit" className="btn btn-success">
                Save Movie
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddMovie;