export interface RequestType {
  value: string;
  label: string;
}

export interface CategoryMetadata {
  value: "flight" | "hotel" | "rail" | "other";
  label: string;
  types: RequestType[];
}

export interface MetadataOption {
  value: string;
  label: string;
}

export interface SupportMetadata {
  categories: CategoryMetadata[];
  statuses: MetadataOption[];
  priorities: MetadataOption[];
  recordCount: number;
  dateRange: {
    from: string;
    to: string;
  };
  maxPageSize: number;
  timeZone: string;
  createPersists: boolean;
  scenarios: string[];
}

export interface SupportFiltersState {
  priority: string;
  type: string;
  reference: string;
  fromDate: string;
  toDate: string;
}

export interface SupportFiltersProps {
  filters: SupportFiltersState;
  onFiltersChange: (filters: SupportFiltersState) => void;
  onSearch: () => void;
  onReset: () => void;
  requestTypes?: RequestType[];
}

export const initialFilters: SupportFiltersState = {
  priority: "",
  type: "",
  reference: "",
  fromDate: "",
  toDate: "",
};
