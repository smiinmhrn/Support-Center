"use client";

import { useState } from "react";
import SupportHeader from "@/components/layout/header/SupportHeader";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<
    "flight" | "hotel" | "rail" | "other"
  >("flight");

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="min-h-screen bg-[#F5F7FC]">
      <SupportHeader
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onNewRequest={() => console.log("New Request")}
      />
    </main>
  );
}
