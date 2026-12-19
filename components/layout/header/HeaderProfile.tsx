import { FiBell, FiChevronDown } from "react-icons/fi";

export default function HeaderProfile() {
  return (
    <div className="flex shrink-0 items-center gap-4">
      <button
        type="button"
        aria-label="Notifications"
        className="relative text-[#10163D] transition hover:text-blue-600"
      >
        <FiBell size={24} />

        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-white bg-red-500" />
      </button>

      <div className="h-10 w-px bg-slate-200" />

      <button type="button" className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
          AN
        </div>

        <div className="hidden text-left min-[943px]:block">
          <p className="text-sm font-bold text-[#10163D]">Ali Navid</p>

          <p className="text-sm text-slate-600">Operations</p>
        </div>

        <FiChevronDown size={19} className="ml-1 text-slate-700" />
      </button>
    </div>
  );
}
