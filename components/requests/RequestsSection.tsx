
import StatusTabs from "./StatusTabs";
import RequestsTable from "./RequestsTable";
import Pagination from "./Pagination";

import type {
  RequestTab,
  StatusCounts,
  SupportRequest,
  PaginationInfo,
} from "./types";

interface RequestsSectionProps {
  requests: SupportRequest[];
  counts: StatusCounts;
  activeTab: RequestTab;
  pagination: PaginationInfo;

  sortBy: string;
  sortDirection: "asc" | "desc";

  onTabChange: (tab: RequestTab) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSortChange: (value: string) => void;
  onViewRequest: (id: string) => void;
}

export default function RequestsSection({
  requests,
  counts,
  activeTab,
  pagination,
  sortBy,
  sortDirection,
  onTabChange,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onViewRequest,
}: RequestsSectionProps) {
  return (
    <section className="space-y-4">
      <StatusTabs
        activeTab={activeTab}
        counts={counts}
        onTabChange={onTabChange}
      />

      <RequestsTable
        requests={requests}
        total={pagination.total}
        sortBy={sortBy}
        sortDirection={sortDirection}
        onSortChange={onSortChange}
        onView={onViewRequest}
      />

      <Pagination
        page={pagination.page}
        pageSize={pagination.pageSize}
        total={pagination.total}
        totalPages={pagination.totalPages}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </section>
  );
}
