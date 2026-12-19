import {
  FiChevronsLeft,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsRight,
} from "react-icons/fi";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export default function Pagination({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  // Show a maximum of 4 page numbers.
  const visiblePageCount = Math.min(4, totalPages);

  // Calculate the first visible page.
  const firstVisiblePage = Math.max(
    1,
    Math.min(page - 1, totalPages - visiblePageCount + 1),
  );

  // Generate only the visible page numbers.
  const pages = Array.from(
    { length: visiblePageCount },
    (_, index) => firstVisiblePage + index,
  );

  // Shared style for navigation buttons.
  const navigationButtonClass =
    "rounded-md border border-slate-400 bg-white p-2 text-slate-800 hover:border-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
      {/* Results Count */}
      <p className="text-xs text-slate-600">
        Showing {start} – {end} of {total} requests
      </p>

      {/* Page Buttons */}
      <div className="flex items-center gap-1">
        {/* First Page */}
        <button
          type="button"
          disabled={page === 1 || totalPages === 0}
          onClick={() => onPageChange(1)}
          className={navigationButtonClass}
          aria-label="First page"
        >
          <FiChevronsLeft size={18} />
        </button>

        {/* Previous Page */}
        <button
          type="button"
          disabled={page === 1 || totalPages === 0}
          onClick={() => onPageChange(page - 1)}
          className={navigationButtonClass}
          aria-label="Previous page"
        >
          <FiChevronLeft size={18} />
        </button>

        {/* Page Numbers */}
        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            aria-current={page === pageNumber ? "page" : undefined}
            className={`
              min-w-8 rounded-md border px-2.5 py-1.5 text-xs
              ${
                page === pageNumber
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }
            `}
          >
            {pageNumber}
          </button>
        ))}

        {/* Next Page */}
        <button
          type="button"
          disabled={page >= totalPages || totalPages === 0}
          onClick={() => onPageChange(page + 1)}
          className={navigationButtonClass}
          aria-label="Next page"
        >
          <FiChevronRight size={18} />
        </button>

        {/* Last Page */}
        <button
          type="button"
          disabled={page >= totalPages || totalPages === 0}
          onClick={() => onPageChange(totalPages)}
          className={navigationButtonClass}
          aria-label="Last page"
        >
          <FiChevronsRight size={18} />
        </button>
      </div>

      {/* Page Size */}
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <label htmlFor="page-size">Rows per page:</label>

        <select
          id="page-size"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="rounded-md border border-slate-200 bg-white px-2 py-2 outline-none"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>
    </div>
  );
}
