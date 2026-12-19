import { FiSliders, FiChevronUp, FiChevronDown } from "react-icons/fi";

interface FilterHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function FilterHeader({ isOpen, onToggle }: FilterHeaderProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full items-center justify-between bg-[#EAF1FC] px-4 py-2 text-sm font-semibold text-[#26344A] transition hover:bg-[#E2EBFA]"
    >
      <span className="flex items-center gap-3">
        <FiSliders size={18} />
        Filters
      </span>

      {isOpen ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
    </button>
  );
}
