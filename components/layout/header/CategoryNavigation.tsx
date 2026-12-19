import { FiPlus } from "react-icons/fi";

import { categories, type Category } from "./categories";

interface CategoryNavigationProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  onNewRequest: () => void;
}

export default function CategoryNavigation({
  activeCategory,
  onCategoryChange,
  onNewRequest,
}: CategoryNavigationProps) {
  return (
    <div className="flex flex-col gap-2.5 px-5 py-4 sm:flex-row sm:items-center">
      <div className="grid w-full flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              className={`
                flex h-12 items-center justify-center gap-3
                rounded-xl font-bold transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                    : "bg-blue-50 text-[#10163D] hover:bg-blue-100"
                }
              `}
            >
              <Icon size={24} />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNewRequest}
        className="flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700 sm:w-auto"
      >
        <FiPlus size={23} />
        <span>New Request</span>
      </button>
    </div>
  );
}
