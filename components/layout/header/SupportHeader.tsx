import HeaderTop from "./HeaderTop";
import CategoryNavigation from "./CategoryNavigation";

import type { Category } from "./categories";

interface SupportHeaderProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onNewRequest: () => void;
}

export default function SupportHeader({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  onNewRequest,
}: SupportHeaderProps) {
  return (
    <header className="w-full bg-white">
      <HeaderTop searchTerm={searchTerm} onSearchChange={onSearchChange} />

      <CategoryNavigation
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        onNewRequest={onNewRequest}
      />
    </header>
  );
}
