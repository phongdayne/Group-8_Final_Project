import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieById } from "../services/movieService";
import { getMovieAccess, unlockMovie } from "../services/userService";
import {
  addToWishlist,
  removeFromWishlist,
  checkWishlist
} from "../services/wishlistService";
import Navbar from "../components/Navbar";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [access, setAccess] = useState(null);
  const [inWishlist, setInWishlist] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadMovie = async () => {
    try {
      const res = await getMovieById(id);
      setMovie(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error loading movie");
    }
  };

  const loadAccess = async () => {
    try {
      const res = await getMovieAccess(id);
      setAccess(res.data);
    } catch (err) {
      console.log(err.response?.data?.message || "Cannot load access");
    }
  };

  const loadWishlistStatus = async () => {
    try {
      const res = await checkWishlist(id);
      setInWishlist(res.data.inWishlist);
    } catch (err) {
      console.log(err.response?.data?.message || "Cannot load wishlist status");
    }
  };

  useEffect(() => {
    loadMovie();
    loadAccess();
    loadWishlistStatus();
  }, [id]);

  const handleWatch = async () => {
    try {
      const res = await unlockMovie(id);

      if (res.data.charged) {
        alert(
          `Đã mở khóa phim thành công. Số dư còn lại: ${res.data.balance}. Hạn xem đến: ${new Date(
            res.data.accessExpiresAt
          ).toLocaleString()}`
        );
      } else {
        alert(
          `Phim vẫn còn hạn xem đến: ${new Date(
            res.data.accessExpiresAt
          ).toLocaleString()}`
        );
      }

      navigate(`/watch/${id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Cannot watch movie");
    }
  };

  const handleWishlist = async () => {
    try {
      if (inWishlist) {
        await removeFromWishlist(id);
        setInWishlist(false);
        alert("Đã xóa khỏi bộ sưu tập");
      } else {
        await addToWishlist(id);
        setInWishlist(true);
        alert("Đã thêm vào bộ sưu tập");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Wishlist action failed");
    }
  };

  if (!movie) {
    return (
      <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
        <Navbar />
        <div className="container py-5">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
      <Navbar />

      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <img
              src={movie.image || "https://via.placeholder.com/400x600?text=No+Image"}
              alt={movie.title}
              className="img-fluid rounded shadow"
              style={{ width: "100%", maxHeight: "560px", objectFit: "cover" }}
            />

            <button className="btn btn-danger btn-lg w-100 mt-4" onClick={handleWatch}>
              XEM PHIM
            </button>

            <button className="btn btn-warning btn-lg w-100 mt-3" onClick={handleWishlist}>
              {inWishlist ? "Xóa khỏi bộ sưu tập" : "Thêm vào bộ sưu tập"}
            </button>
          </div>

          <div className="col-md-8">
            <div className="p-4 rounded shadow" style={{ background: "#041b36" }}>
              <h1 className="fw-bold mb-3">{movie.title}</h1>
              <h4 className="text-secondary mb-4">{movie.description}</h4>

              <div className="row mb-4">
                <div className="col-md-6">
                  <p><strong>Thể loại:</strong> {movie.genre}</p>
                  <p><strong>Năm phát hành:</strong> {movie.releaseYear}</p>
                  <p><strong>Giá xem:</strong> {movie.price || 0} đ</p>
                  <p><strong>Phân loại:</strong> {movie.type === "series" ? "Phim bộ" : "Phim lẻ"}</p>
                </div>

                <div className="col-md-6">
                  <p><strong>Giới hạn tuổi:</strong> {movie.minimumAge || 0}+</p>
                  <p><strong>Tài khoản:</strong> {user?.name}</p>
                  <p>
                    <strong>Hạn xem hiện tại:</strong>{" "}
                    {access?.hasAccess
                      ? new Date(access.accessExpiresAt).toLocaleString()
                      : "Chưa mở khóa"}
                  </p>
                  <p><strong>Lượt xem:</strong> {movie.views || 0}</p>
                </div>
              </div>

              <hr className="border-secondary" />

              <p className="mb-0 text-light-emphasis">
                Sau khi bấm <strong>XEM PHIM</strong>:
                <br />
                - Nếu bạn chưa mua hoặc đã hết hạn 10 ngày, hệ thống sẽ trừ tiền.
                <br />
                - Nếu phim vẫn còn hạn xem, hệ thống sẽ không trừ lại tiền.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;