interface FilterSelectProps {
  label: string;
  value: string;
  options: {
    value: string;
    label: string;
  }[];
  placeholder: string;
  onChange: (value: string) => void;
}

export default function FilterSelect({
  label,
  value,
  options,
  placeholder,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#253047]">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-lg border border-[#D5DCE8] bg-white px-3 text-xs text-gray-700 outline-none focus:border-blue-500"
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
