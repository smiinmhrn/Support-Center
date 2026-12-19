"use client";

import { useState } from "react";

import FilterHeader from "./FilterHeader";
import DateRangeFilter from "./DateRangeFilter";
import ReferenceFilter from "./Reference";
import FilterSelect from "./FilterSelect";
import FilterActions from "./FilterActions";

import { initialFilters, type SupportFiltersProps } from "./types";

export default function SupportFilters({
  filters,
  onFiltersChange,
  onSearch,
  requestTypes = [],
}: SupportFiltersProps) {
  const [isOpen, setIsOpen] = useState(true);

  const updateFilter = (key: keyof typeof filters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const handleReset = () => {
    onFiltersChange({ ...initialFilters });
  };

  return (
    <section className="w-full overflow-hidden rounded-xl border border-[#DCE5F5] bg-white shadow-sm">
      <FilterHeader
        isOpen={isOpen}
        onToggle={() => setIsOpen((prev) => !prev)}
      />

      {isOpen && (
        <div className="space-y-3 p-4">
          {/* First Row */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DateRangeFilter
              fromDate={filters.fromDate}
              toDate={filters.toDate}
              onFromDateChange={(value) => updateFilter("fromDate", value)}
              onToDateChange={(value) => updateFilter("toDate", value)}
            />

            <ReferenceFilter
              value={filters.reference}
              onChange={(value) => updateFilter("reference", value)}
            />
          </div>

          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_104px_108px]">
            <FilterSelect
              label="Priority"
              value={filters.priority}
              placeholder="All Priorities"
              options={[
                { value: "low", label: "Low" },
                { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
              ]}
              onChange={(value) => updateFilter("priority", value)}
            />

            <FilterSelect
              label="Type"
              value={filters.type}
              placeholder="All Types"
              options={requestTypes}
              onChange={(value) => updateFilter("type", value)}
            />

            <FilterActions onSearch={onSearch} onReset={handleReset} />
          </div>
        </div>
      )}
    </section>
  );
}
