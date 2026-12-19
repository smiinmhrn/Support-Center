import {
  FiMail,
  FiFolder,
  FiRefreshCw,
  FiMessageCircle,
  FiCheckCircle,
} from "react-icons/fi";

import type { RequestTab, StatusCounts } from "./types";

interface StatusTabsProps {
  activeTab: RequestTab;
  counts: StatusCounts;
  onTabChange: (tab: RequestTab) => void;
}

const tabs = [
  { id: "unread", label: "Unread", icon: FiMail },
  { id: "open", label: "Open", icon: FiFolder },
  { id: "in_process", label: "In Process", icon: FiRefreshCw },
  { id: "need_reply", label: "Need Reply", icon: FiMessageCircle },
  { id: "closed", label: "Close", icon: FiCheckCircle },
] as const;

export default function StatusTabs({
  activeTab,
  counts,
  onTabChange,
}: StatusTabsProps) {
  return (
    <div className="overflow-x-auto pb-3">
      <div className="flex min-w-max gap-2 sm:grid sm:min-w-0 sm:grid-cols-3 lg:grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`
                flex shrink-0 items-center justify-center gap-2
                rounded-lg border px-4 py-3
                text-sm font-semibold transition
                ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                    : "border-[#DCE5F5] bg-white text-slate-700 hover:bg-blue-50"
                }
              `}
            >
              <Icon size={17} />

              <span>{tab.label}</span>

              <span
                className={`
                  text-xs
                  ${isActive ? "text-blue-100" : "text-slate-500"}
                `}
              >
                ({counts[tab.id]})
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
