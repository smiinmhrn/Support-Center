
export interface SupportFiltersState {
  fromDate: string;
  toDate: string;
  reference: string;
  priority: string;
  type: string;
}

export interface RequestType {
  value: string;
  label: string;
}

export interface SupportFiltersProps {
  filters: SupportFiltersState;
  onFiltersChange: (filters: SupportFiltersState) => void;
  onSearch: () => void;
  requestTypes?: RequestType[];
}

export const initialFilters: SupportFiltersState = {
  fromDate: "",
  toDate: "",
  reference: "",
  priority: "",
  type: "",
};
