import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getMyWishlist, removeFromWishlist } from "../services/wishlistService";
import { Link } from "react-router-dom";

function Collection() {
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    try {
      const res = await getMyWishlist();
      setItems(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Cannot load collection");
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleRemove = async (movieId) => {
    try {
      await removeFromWishlist(movieId);
      loadItems();
    } catch (err) {
      alert(err.response?.data?.message || "Cannot remove movie");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
      <Navbar />

      <div className="container py-5">
        <h1 className="fw-bold text-center mb-5">Bộ sưu tập phim của bạn</h1>

        {items.length === 0 ? (
          <p className="text-center text-secondary">Chưa có phim nào trong bộ sưu tập.</p>
        ) : (
          <div className="row">
            {items.map((item) => (
              <div className="col-md-6 col-lg-3 mb-4" key={item._id}>
                <div className="card h-100 border-0 shadow" style={{ background: "#041b36", color: "white" }}>
                  <img
                    src={item.movie?.image || "https://via.placeholder.com/300x450?text=No+Image"}
                    alt={item.movie?.title}
                    className="card-img-top"
                    style={{ height: "320px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5>{item.movie?.title}</h5>
                    <p className="text-secondary">{item.movie?.genre}</p>

                    <div className="d-flex gap-2 flex-wrap">
                      <Link to={`/movies/${item.movie?._id}`} className="btn btn-primary btn-sm">
                        Chi tiết
                      </Link>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleRemove(item.movie?._id)}
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Collection;