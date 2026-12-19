
import { FiSearch, FiRefreshCw } from "react-icons/fi";

interface FilterActionsProps {
  onSearch: () => void;
  onReset: () => void;
}

export default function FilterActions({
  onSearch,
  onReset,
}: FilterActionsProps) {
  return (
    <>
      <button
        type="button"
        onClick={onSearch}
        className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0866D9] px-4 text-xs font-semibold text-white transition hover:bg-[#0757BB]"
      >
        <FiSearch size={15} />
        Search
      </button>

      <button
        type="button"
        onClick={onReset}
        className="flex h-10 items-center justify-center gap-2 rounded-lg border border-[#CBD4E2] bg-white px-4 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
      >
        <FiRefreshCw size={14} />
        Reset
      </button>
    </>
  );
}
