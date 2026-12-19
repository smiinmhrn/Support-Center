
import { FiCalendar } from "react-icons/fi";

interface DateRangeFilterProps {
  fromDate: string;
  toDate: string;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
}

export default function DateRangeFilter({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
}: DateRangeFilterProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#253047]">
        Creation Date
      </label>

      <div className="flex h-10 items-center gap-2 rounded-lg border border-[#D5DCE8] px-3 focus-within:border-blue-500">
        <FiCalendar size={15} className="shrink-0 text-gray-500" />

        <input
          type="date"
          value={fromDate}
          max={toDate || undefined}
          onChange={(e) => onFromDateChange(e.target.value)}
          aria-label="From date"
          className="min-w-0 flex-1 bg-transparent text-xs text-gray-700 outline-none"
        />

        <span className="text-xs text-gray-400">–</span>

        <input
          type="date"
          value={toDate}
          min={fromDate || undefined}
          onChange={(e) => onToDateChange(e.target.value)}
          aria-label="To date"
          className="min-w-0 flex-1 bg-transparent text-xs text-gray-700 outline-none"
        />
      </div>
    </div>
  );
}
