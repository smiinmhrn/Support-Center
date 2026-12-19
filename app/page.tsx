"use client";

import { useState } from "react";
import SupportHeader from "@/components/layout/header/SupportHeader";
import SupportFilters, {
  type SupportFiltersState,
} from "@/components/filters/Filters";

const initialFilters: SupportFiltersState = {
  fromDate: "",
  toDate: "",
  reference: "",
  priority: "",
  type: "",
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<
    "flight" | "hotel" | "rail" | "other"
  >("flight");

  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState<SupportFiltersState>(initialFilters);

  const handleSearch = () => {
    console.log("Applied filters:", {
      ...filters,
      category: activeCategory,
      searchTerm,
    });
  };

  return (
    <main className="min-h-screen bg-[#F5F7FC]">
      <SupportHeader
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onNewRequest={() => console.log("New Request")}
      />

      <div className="mx-auto max-w p-5">
        <SupportFilters
          filters={filters}
          onFiltersChange={setFilters}
          onSearch={handleSearch}
        />
      </div>
    </main>
  );
}
