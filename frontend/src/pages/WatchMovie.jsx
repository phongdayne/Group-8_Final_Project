import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getMovieAccess } from "../services/userService";

function WatchMovie() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const loadAccess = async () => {
      try {
        const res = await getMovieAccess(id);

        if (!res.data.hasAccess) {
          alert("Bạn chưa mở khóa phim hoặc đã hết hạn xem. Hãy quay lại trang chi tiết.");
          navigate(`/movies/${id}`);
          return;
        }

        setData(res.data);
      } catch (err) {
        alert(err.response?.data?.message || "Cannot access watch page");
        navigate(`/movies/${id}`);
      }
    };

    loadAccess();
  }, [id, navigate]);

  if (!data) {
    return (
      <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
        <Navbar />
        <div className="container py-5">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const movie = data.movie;

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
      <Navbar />

      <div className="container-fluid px-4 py-4">
        <h2 className="mb-3">{movie.title}</h2>
        <p className="text-secondary">
          Hạn xem đến: {new Date(data.accessExpiresAt).toLocaleString()}
        </p>

        <div
          className="rounded shadow d-flex align-items-center justify-content-center"
          style={{
            background: "black",
            minHeight: "70vh",
            color: "white",
            fontSize: "1.5rem"
          }}
        >
          <div className="text-center">
            <p className="mb-3">Trang xem phim</p>
            <p className="text-secondary">
              Ở đây bạn có thể gắn video player thật sau này
            </p>
            <img
              src={movie.image || "https://via.placeholder.com/500x300?text=Movie+Player"}
              alt={movie.title}
              style={{ maxWidth: "500px", width: "100%", borderRadius: "12px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default WatchMovie;