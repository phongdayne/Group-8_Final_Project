import { Link } from "react-router-dom";

function MovieCard({ movie, onDelete }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  return (
    <div className="col-md-6 col-lg-3 mb-4">
      <div
        className="card h-100 shadow-sm border-0"
        style={{ background: "#071a33", color: "white" }}
      >
        {movie.image ? (
          <img
            src={movie.image}
            className="card-img-top"
            alt={movie.title}
            style={{ height: "320px", objectFit: "cover" }}
          />
        ) : (
          <div
            className="d-flex align-items-center justify-content-center bg-secondary"
            style={{ height: "320px" }}
          >
            No Image
          </div>
        )}

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{movie.title}</h5>
          <p className="text-secondary mb-2">{movie.genre}</p>
          <p className="mb-1"><strong>Year:</strong> {movie.releaseYear}</p>
          <p className="mb-1"><strong>Price:</strong> {movie.price || 0}</p>
          <p className="mb-3"><strong>Age:</strong> {movie.minimumAge || 0}+</p>

          <div className="mt-auto d-flex flex-wrap gap-2">
            <Link to={`/movies/${movie._id}`} className="btn btn-sm btn-primary">
              Chi tiết
            </Link>

            {isAdmin && (
              <>
                <Link to={`/edit/${movie._id}`} className="btn btn-sm btn-warning">
                  Sửa
                </Link>

                <button
                  onClick={() => onDelete(movie._id)}
                  className="btn btn-sm btn-danger"
                >
                  Xóa
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;