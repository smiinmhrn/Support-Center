import { FiSearch } from "react-icons/fi";

interface HeaderSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function HeaderSearch({
  searchTerm,
  onSearchChange,
}: HeaderSearchProps) {
  return (
    <div className="hidden min-[946px]:flex max-w-100 flex-1 items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 shadow-sm transition focus-within:border-blue-500">
      <FiSearch size={20} className="shrink-0 text-slate-700" />

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search bookings, requests, customers..."
        className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-600"
      />

      <kbd className="whitespace-nowrap rounded border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600">
        Ctrl + K
      </kbd>
    </div>
  );
}
