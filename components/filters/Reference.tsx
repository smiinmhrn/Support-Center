import { FiSearch } from "react-icons/fi";

interface ReferenceFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ReferenceFilter({
  value,
  onChange,
}: ReferenceFilterProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#253047]">
        Reference (SR / PO)
      </label>

      <div className="flex h-10 items-center gap-2 rounded-lg border border-[#D5DCE8] px-3 focus-within:border-blue-500">
        <FiSearch size={16} className="shrink-0 text-gray-500" />

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter Reference / PO Number (e.g. SR00045281, PO13625230)"
          className="w-full bg-transparent text-xs text-gray-700 outline-none placeholder:text-gray-400"
        />
      </div>
    </div>
  );
}
