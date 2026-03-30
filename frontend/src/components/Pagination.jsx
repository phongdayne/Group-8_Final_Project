function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const buildPages = () => {
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i += 1) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("start-ellipsis");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i += 1) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("end-ellipsis");
    }

    pages.push(totalPages);

    return pages;
  };

  const pages = buildPages();

  return (
    <div className="custom-pagination mt-4">
      <div className="custom-pagination__numbers">
        {pages.map((item) =>
          typeof item === "number" ? (
            <button
              key={item}
              type="button"
              className={`custom-page-btn ${currentPage === item ? "active" : ""}`}
              onClick={() => onPageChange(item)}
            >
              {item}
            </button>
          ) : (
            <span key={item} className="custom-page-dots">
              ...
            </span>
          )
        )}
      </div>

      <div className="custom-pagination__actions">
        <button
          type="button"
          className="custom-page-nav"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Trang trước
        </button>

        <button
          type="button"
          className="custom-page-nav"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Trang sau
        </button>
      </div>
    </div>
  );
}

export default Pagination;