"use client";

import { useState } from "react";

import SupportHeader from "@/components/layout/header/SupportHeader";
import SupportFilters from "@/components/filters/SupportFilters";
import RequestsSection from "@/components/requests/RequestsSection";

import {
  initialFilters,
  type SupportFiltersState,
  type SupportMetadata,
} from "@/components/filters/types";

import type { RequestTab, SupportRequest } from "@/components/requests/types";

import { useSupportMetadata, useSupportRequests } from "@/hooks/useSupport";

import type { SupportRequestParams } from "@/lib/api/support";

interface SupportApiResponse {
  items: SupportRequest[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  statusCounts: {
    unread: number;
    open: number;
    in_process: number;
    need_reply: number;
    closed: number;
  };
}

type Category = "flight" | "hotel" | "rail" | "other";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("flight");

  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState<SupportFiltersState>(initialFilters);

  const [appliedFilters, setAppliedFilters] =
    useState<SupportFiltersState>(initialFilters);

  const [activeTab, setActiveTab] = useState<RequestTab>("unread");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [sortBy, setSortBy] =
    useState<SupportRequestParams["sortBy"]>("createdAt");

  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Fetch metadata.
  const { data: metadata, isLoading: metadataLoading } = useSupportMetadata();

  const metadataResponse = metadata as SupportMetadata | undefined;

  // Get request types for the selected category only.
  const requestTypes =
    metadataResponse?.categories.find(
      (category) => category.value === activeCategory,
    )?.types ?? [];

  // Build API request parameters.
  const requestParams: SupportRequestParams = {
    category: activeCategory,

    ...(activeTab === "unread" ? { unread: true } : { status: activeTab }),

    ...(appliedFilters.priority
      ? {
          priority: appliedFilters.priority as "low" | "medium" | "high",
        }
      : {}),

    ...(appliedFilters.type ? { type: appliedFilters.type } : {}),

    // Both search inputs use the API's reference parameter.
    // The header search takes priority when it has a value.
    ...(searchTerm.trim() || appliedFilters.reference.trim()
      ? {
          reference: searchTerm.trim() || appliedFilters.reference.trim(),
        }
      : {}),

    ...(appliedFilters.fromDate ? { fromDate: appliedFilters.fromDate } : {}),

    ...(appliedFilters.toDate ? { toDate: appliedFilters.toDate } : {}),

    page,
    pageSize,
    sortBy,
    sortDirection,
  };

  // Fetch support requests.
  const { data, isLoading, isFetching, isError, error, refetch } =
    useSupportRequests(requestParams);

  const response = data as SupportApiResponse | undefined;

  const requests = response?.items ?? [];

  const pagination = response?.pagination ?? {
    page,
    pageSize,
    total: 0,
    totalPages: 0,
  };

  const statusCounts = response?.statusCounts ?? {
    unread: 0,
    open: 0,
    in_process: 0,
    need_reply: 0,
    closed: 0,
  };

  // Apply filters.
  const handleSearch = () => {
    setPage(1);
    setAppliedFilters({ ...filters });
  };

  // Reset filters and apply the reset immediately.
  const handleReset = () => {
    setFilters({ ...initialFilters });
    setAppliedFilters({ ...initialFilters });
    setPage(1);
  };

  // Change category.
  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);

    // A type from the previous category may not be valid.
    setFilters((previous) => ({
      ...previous,
      type: "",
    }));

    setAppliedFilters((previous) => ({
      ...previous,
      type: "",
    }));

    setPage(1);
  };

  // Change tab.
  const handleTabChange = (tab: RequestTab) => {
    setActiveTab(tab);
    setPage(1);
  };

  // Change page.
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  // Change page size.
  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  // Change sorting.
  const handleSortChange = (value: string) => {
    const [field, direction] = value.split(":");

    setSortBy(field as SupportRequestParams["sortBy"]);

    if (direction === "asc" || direction === "desc") {
      setSortDirection(direction);
    } else {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
    }

    setPage(1);
  };

  // View request.
  const handleViewRequest = (id: string) => {
    console.log("View request:", id);
  };

  // New request.
  const handleNewRequest = () => {
    console.log("New Request");
  };

  return (
    <main className="min-h-screen bg-[#F5F7FC]">
      <SupportHeader
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);
          setPage(1);
        }}
        onNewRequest={handleNewRequest}
      />

      <div className="mx-auto max-w space-y-5 p-5">
        <SupportFilters
          filters={filters}
          onFiltersChange={setFilters}
          onSearch={handleSearch}
          onReset={handleReset}
          requestTypes={requestTypes}
        />

        {metadataLoading || isLoading ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            Loading requests...
          </div>
        ) : isError ? (
          <div className="rounded-xl bg-white p-10 text-center">
            <p className="text-red-600">
              {error instanceof Error ? error.message : "Something went wrong."}
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {isFetching && (
              <p className="text-xs text-slate-500">Updating requests...</p>
            )}

            <RequestsSection
              requests={requests}
              counts={statusCounts}
              activeTab={activeTab}
              pagination={pagination}
              sortBy={sortBy ?? "createdAt"}
              sortDirection={sortDirection}
              onTabChange={handleTabChange}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
              onSortChange={handleSortChange}
              onViewRequest={handleViewRequest}
            />
          </>
        )}
      </div>
    </main>
  );
}
