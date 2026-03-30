import { useEffect, useMemo, useState } from "react";
import { getMovies, deleteMovie } from "../services/movieService";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [genre, setGenre] = useState("All");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    totalMovies: 0,
    totalPages: 1,
    hasPrevPage: false,
    hasNextPage: false
  });
  const [loading, setLoading] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  const currentPage = Math.max(Number(searchParams.get("page")) || 1, 1);

  useEffect(() => {
    const genreFromUrl = searchParams.get("genre") || "All";
    setGenre(genreFromUrl);
  }, [searchParams]);

  const requestParams = useMemo(() => {
    return {
      search: searchParams.get("search") || "",
      genre: searchParams.get("genre") || "All",
      type: searchParams.get("type") || "",
      isNew: searchParams.get("isNew") || "",
      hot: searchParams.get("hot") || "",
      page: currentPage,
      limit: 8
    };
  }, [searchParams, currentPage]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const res = await getMovies(requestParams);

      setMovies(res.data.movies || []);
      setPagination(
        res.data.pagination || {
          page: 1,
          limit: 8,
          totalMovies: 0,
          totalPages: 1,
          hasPrevPage: false,
          hasNextPage: false
        }
      );
    } catch (err) {
      alert(err.response?.data?.message || "Error loading movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [requestParams]);

  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);

      if (movies.length === 1 && currentPage > 1) {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set("page", String(currentPage - 1));
        setSearchParams(nextParams);
        return;
      }

      fetchMovies();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  const handleGenreChange = (value) => {
    setGenre(value);

    const nextParams = new URLSearchParams(searchParams);

    if (value === "All") {
      nextParams.delete("genre");
    } else {
      nextParams.set("genre", value);
    }

    nextParams.set("page", "1");
    setSearchParams(nextParams);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > pagination.totalPages) return;

    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(nextPage));
    setSearchParams(nextParams);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white", width: "100%" }}>
      <Navbar />

      <div className="container-fluid px-4 py-4">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold mb-1">Movie List</h2>
            <div className="text-light-emphasis">
              Showing {movies.length} / {pagination.totalMovies} movies
            </div>
          </div>

          {isAdmin && (
            <Link to="/add" className="btn btn-success">
              Add Movie
            </Link>
          )}
        </div>

        <div className="mb-4">
          <select
            className="form-select w-auto"
            style={{ minWidth: "180px" }}
            value={genre}
            onChange={(e) => handleGenreChange(e.target.value)}
          >
            <option value="All">All Genre</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Comedy">Comedy</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Horror">Horror</option>
          </select>
        </div>

        {loading ? (
          <div className="alert alert-secondary">Loading movies...</div>
        ) : movies.length === 0 ? (
          <div className="alert alert-secondary">No movies found</div>
        ) : (
          <>
            <div className="row g-4">
              {movies.map((movie) => (
                <MovieCard key={movie._id} movie={movie} onDelete={handleDelete} />
              ))}
            </div>

            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Movies;