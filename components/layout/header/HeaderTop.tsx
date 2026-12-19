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
      {/* Logo and Title */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Open menu"
          className="text-slate-800 transition hover:text-blue-600"
        >
          <FiMenu size={23} />
        </button>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <FiHeadphones
            size={32}
            className="shrink-0 text-[#10163D] sm:size-[43px]"
          />

          <div className="min-w-0">
            <h1 className="whitespace-nowrap text-base font-extrabold leading-tight text-[#10163D] sm:text-xl">
              Support Center
            </h1>

            <p className="hidden whitespace-nowrap text-xs text-slate-600 sm:block sm:text-sm">
              Manage and track all your support requests
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <HeaderSearch searchTerm={searchTerm} onSearchChange={onSearchChange} />

      {/* Profile */}
      <HeaderProfile />
    </div>
  );
}
