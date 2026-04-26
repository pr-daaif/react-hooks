export default function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <nav className="mt-4 d-flex justify-content-center align-items-center gap-3">
      <button
        className="btn btn-outline-secondary"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <i className="bi bi-chevron-left me-1"></i>Précédent
      </button>

      <span className="text-muted small">
        Page {currentPage} / {totalPages}
      </span>

      <button
        className="btn btn-outline-secondary"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Suivant<i className="bi bi-chevron-right ms-1"></i>
      </button>
    </nav>
  )
}
