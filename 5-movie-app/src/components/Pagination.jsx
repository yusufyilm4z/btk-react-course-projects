export default function Pagination({
  previousPage,
  nextPage,
  currentPage,
  totalPages,
}) {
  return (
    <nav>
      <ul className="pagination d-flex justify-content-between">
        <li className={currentPage !== 1 ? "page-item" : "page-item disabled"}>
          <a className="page-link" href="#" onClick={previousPage}>
            Geri
          </a>
        </li>
        <li className="page-item">
          <p className="page-link mb-0">
            {currentPage} of {totalPages}
          </p>
        </li>
        <li
          className={
            currentPage < totalPages ? "page-item" : "page-item disabled"
          }
        >
          <a className="page-link" href="#" onClick={nextPage}>
            İleri
          </a>
        </li>
      </ul>
    </nav>
  );
}
