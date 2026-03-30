import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [open, setOpen] = useState(false);
  const [hotOpen, setHotOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/movies?search=${encodeURIComponent(keyword)}`);
  };

  const goToHot = (type) => {
    setHotOpen(false);
    navigate(`/movies?hot=${type}`);
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 py-3 shadow-sm"
      style={{ background: "#02152b", width: "100%" }}
    >
      <div className="w-100 d-flex align-items-center justify-content-between gap-4">
        <div className="d-flex align-items-center gap-4 flex-wrap">
          <Link
            className="navbar-brand fw-bold fs-2 m-0"
            to="/movies"
            style={{ color: "#9de3ff" }}
          >
            FilmFriend
          </Link>

          <form className="d-flex" onSubmit={handleSearch}>
            <input
              className="form-control"
              type="search"
              placeholder="Tìm kiếm"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              style={{ minWidth: "240px" }}
            />
          </form>

          <Link className="nav-link text-white" to="/movies?isNew=true">
            Phim mới
          </Link>

          <Link className="nav-link text-white" to="/movies?type=single">
            Phim lẻ
          </Link>

          <Link className="nav-link text-white" to="/movies?type=series">
            Phim bộ
          </Link>

          <div className="position-relative">
            <button
              type="button"
              className="btn btn-link nav-link text-white text-decoration-none p-0 border-0"
              onClick={() => setHotOpen(!hotOpen)}
            >
              Phim hot ▼
            </button>

            {hotOpen && (
              <div
                className="position-absolute mt-2 rounded shadow"
                style={{
                  minWidth: "190px",
                  zIndex: 1000,
                  background: "#ffffff",
                  border: "1px solid #dcdcdc",
                  overflow: "hidden"
                }}
              >
                <button
                  type="button"
                  onClick={() => goToHot("day")}
                  style={menuItemStyle}
                >
                  Hot ngày
                </button>

                <button
                  type="button"
                  onClick={() => goToHot("week")}
                  style={menuItemStyle}
                >
                  Hot tuần
                </button>

                <button
                  type="button"
                  onClick={() => goToHot("month")}
                  style={menuItemStyle}
                >
                  Hot tháng
                </button>

                <button
                  type="button"
                  onClick={() => goToHot("year")}
                  style={menuItemStyle}
                >
                  Hot năm
                </button>
              </div>
            )}
          </div>

          <Link className="nav-link text-white" to="/wallet">
            Ví tiền
          </Link>

          <Link className="nav-link text-white" to="/account">
            Tài khoản
          </Link>

          {user?.role === "admin" && (
            <>
              <Link className="nav-link text-white" to="/add">
                Thêm phim
              </Link>
              <Link className="nav-link text-white" to="/admin/topups">
                Duyệt nạp tiền
              </Link>
            </>
          )}
        </div>

        {token && (
          <div className="position-relative">
            <button
              className="btn btn-light rounded-circle"
              style={{ width: "42px", height: "42px" }}
              onClick={() => setOpen(!open)}
            >
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </button>

            {open && (
              <div
                className="position-absolute end-0 mt-2 bg-dark text-white rounded shadow"
                style={{ width: "220px", zIndex: 1000 }}
              >
                <button
                  className="dropdown-item text-white py-2"
                  onClick={() => navigate("/account")}
                >
                  Tài khoản
                </button>

                <button
                  className="dropdown-item text-white py-2"
                  onClick={() => navigate("/wallet")}
                >
                  Donate / Ví tiền
                </button>

                <button
                  className="dropdown-item text-white py-2"
                  onClick={() => navigate("/collection")}
                >
                  Bộ sưu tập
                </button>

                {user?.role === "admin" && (
                  <button
                    className="dropdown-item text-white py-2"
                    onClick={() => navigate("/admin/topups")}
                  >
                    Duyệt nạp tiền
                  </button>
                )}

                <button
                  className="dropdown-item text-white py-2"
                  onClick={logout}
                >
                  Thoát
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

const menuItemStyle = {
  display: "block",
  width: "100%",
  padding: "10px 14px",
  background: "#ffffff",
  color: "#111827",
  border: "none",
  textAlign: "left",
  cursor: "pointer",
  fontSize: "15px"
};

export default Navbar;