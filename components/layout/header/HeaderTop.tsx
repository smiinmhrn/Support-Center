import { FiMenu, FiHeadphones } from "react-icons/fi";

import HeaderSearch from "./HeaderSearch";
import HeaderProfile from "./HeaderProfile";

interface HeaderTopProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function HeaderTop({
  searchTerm,
  onSearchChange,
}: HeaderTopProps) {
  return (
    <div className="flex min-h-19 items-center justify-between gap-5 border-b border-slate-200 px-5">
      <div className="flex shrink-0 items-center gap-5">
        <button
          type="button"
          aria-label="Open menu"
          className="text-slate-800 transition hover:text-blue-600"
        >
          <FiMenu size={23} />
        </button>

        <div className="flex items-center gap-3">
          <FiHeadphones size={43} className="shrink-0 text-[#10163D]" />

          <div>
            <h1 className="text-xl font-extrabold leading-tight text-[#10163D]">
              Support Center
            </h1>

            <p className="whitespace-nowrap text-sm text-slate-600">
              Manage and track all your support requests
            </p>
          </div>
        </div>
      </div>

      <HeaderSearch searchTerm={searchTerm} onSearchChange={onSearchChange} />

      <HeaderProfile />
    </div>
  );
}
