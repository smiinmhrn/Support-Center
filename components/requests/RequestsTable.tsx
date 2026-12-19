
import RequestRow from "./RequestRow";
import type { SupportRequest } from "./types";

interface RequestsTableProps {
  requests: SupportRequest[];
  total: number;
  sortBy: string;
  sortDirection: "asc" | "desc";
  onSortChange: (value: string) => void;
  onView: (id: string) => void;
}

export default function RequestsTable({
  requests,
  total,
  sortBy,
  sortDirection,
  onSortChange,
  onView,
}: RequestsTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#DCE5F5] bg-white shadow-sm">
      {/* Table Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4">
        <h2 className="text-base font-bold text-slate-900">
          ☷ &nbsp; Support Requests ({total})
        </h2>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <label htmlFor="request-sort">Sort:</label>

          <select
            id="request-sort"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500"
          >
            <option value="createdAt">Creation Date</option>
            <option value="updatedAt">Last Updated</option>
            <option value="priority">Priority</option>
            <option value="reference">Reference</option>
          </select>

          <button
            type="button"
            onClick={() =>
              onSortChange(
                sortDirection === "desc"
                  ? `${sortBy}:asc`
                  : `${sortBy}:desc`
              )
            }
            className="rounded-lg border border-slate-200 px-2 py-2 hover:bg-slate-50"
            title="Change sort direction"
          >
            {sortDirection === "desc" ? "↓" : "↑"}
          </button>
        </div>
      </div>

      {/* Column Headers */}
      <div
        className="
          hidden border-b border-slate-100 bg-slate-50
          px-3 py-2 text-xs font-semibold text-slate-500
          md:grid
          md:grid-cols-[minmax(150px,1.2fr)_minmax(120px,1.2fr)_minmax(115px,1fr)_minmax(85px,.7fr)_minmax(75px,.7fr)_minmax(95px,.8fr)_65px]
          md:gap-2
        "
      >
        <span>Reference</span>
        <span>Request</span>
        <span>Date</span>
        <span>Priority</span>
        <span>Requester</span>
        <span>Status</span>
        <span>Actions</span>
      </div>

      {/* Request Rows */}
      {requests.length > 0 ? (
        requests.map((request) => (
          <RequestRow
            key={request.id}
            request={request}
            onView={onView}
          />
        ))
      ) : (
        <div className="px-4 py-12 text-center text-sm text-slate-500">
          No requests found.
        </div>
      )}
    </section>
  );
}
