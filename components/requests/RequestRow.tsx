import { FiCalendar, FiUser, FiEye, FiMoreVertical } from "react-icons/fi";

import { FaPlane, FaHotel, FaTrain, FaBuilding } from "react-icons/fa";

import type { SupportRequest } from "./types";

interface RequestRowProps {
  request: SupportRequest;
  onView: (id: string) => void;
}

const categoryIcons = {
  flight: FaPlane,
  hotel: FaHotel,
  rail: FaTrain,
  other: FaBuilding,
};

const priorityStyles = {
  high: "bg-red-50 text-red-600",
  medium: "bg-amber-50 text-amber-600",
  low: "bg-green-50 text-green-600",
};

const statusStyles = {
  open: "bg-blue-100 text-blue-700",
  in_process: "bg-green-100 text-green-700",
  need_reply: "bg-blue-100 text-blue-700",
  closed: "bg-slate-100 text-slate-700",
};

const statusLabels = {
  open: "Open",
  in_process: "In Process",
  need_reply: "Need Reply",
  closed: "Closed",
};

const priorityLabels = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export default function RequestRow({ request, onView }: RequestRowProps) {
  const CategoryIcon = categoryIcons[request.category];

  return (
    <div
      className="
        grid grid-cols-1 gap-3 border-b border-slate-100
        px-3 py-3 text-sm
        hover:bg-slate-50
        md:grid-cols-[minmax(150px,1.2fr)_minmax(120px,1.2fr)_minmax(115px,1fr)_minmax(85px,.7fr)_minmax(75px,.7fr)_minmax(95px,.8fr)_65px]
        md:items-center md:gap-2
      "
    >
      {/* Reference */}
      <div className="flex items-center gap-3">
        <span
          className={`
            h-9 w-1 shrink-0 rounded-full
            ${
              request.priority === "high"
                ? "bg-pink-500"
                : request.priority === "medium"
                  ? "bg-yellow-400"
                  : "bg-green-500"
            }
          `}
        />

        <div className="min-w-0">
          <p className="truncate font-semibold text-blue-700">
            Ref: {request.reference}
          </p>

          <p className="truncate text-xs text-slate-600">
            PO: {request.poNumber}
          </p>
        </div>
      </div>

      {/* Category and Subject */}
      <div className="flex items-center gap-3">
        <CategoryIcon size={18} className="shrink-0 text-blue-700" />

        <div className="min-w-0">
          <p className="truncate font-semibold text-slate-800">
            {request.category.charAt(0).toUpperCase() +
              request.category.slice(1)}{" "}
            – {request.subject}
          </p>

          <p className="truncate text-xs text-slate-500">
            {request.description}
          </p>
        </div>
      </div>

      {/* Date */}
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <FiCalendar size={15} />

        <span>
          {request.date} &nbsp; {request.time}
        </span>
      </div>

      {/* Priority */}
      <div>
        <span
          className={`
            inline-flex items-center gap-1 rounded-full
            px-2.5 py-1 text-xs font-semibold
            ${priorityStyles[request.priority]}
          `}
        >
          <span>⚑</span>
          {priorityLabels[request.priority]}
        </span>
      </div>

      {/* Requester */}
      <div className="flex items-center gap-2 text-xs text-slate-700">
        <FiUser size={15} className="shrink-0" />

        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium">
            {request.requester?.displayName ?? "Unknown"}
          </span>

          <span className="truncate text-[10px] text-slate-400">
            {request.requester?.agencyName ?? ""}
          </span>
        </div>
      </div>

      {/* Status */}
      <div>
        <span
          className={`
            inline-flex min-w-20 justify-center rounded-full
            px-2.5 py-1 text-xs font-semibold
            ${statusStyles[request.status]}
          `}
        >
          {statusLabels[request.status]}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 text-slate-600">
        <button
          type="button"
          title="View request"
          aria-label="View request"
          onClick={() => onView(request.id)}
          className="transition hover:text-blue-600"
        >
          <FiEye size={17} />
        </button>

        <button
          type="button"
          title="More options"
          aria-label="More options"
          className="transition hover:text-blue-600"
        >
          <FiMoreVertical size={17} />
        </button>
      </div>
    </div>
  );
}
