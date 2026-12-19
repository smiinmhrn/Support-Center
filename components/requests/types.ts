export type RequestStatus = "open" | "in_process" | "need_reply" | "closed";

export type RequestTab = "unread" | RequestStatus;

export interface SupportRequest {
  id: string;
  reference: string;
  poNumber: string;
  category: "flight" | "hotel" | "rail" | "other";
  subject: string;
  description: string;
  date: string;
  time: string;
  priority: "low" | "medium" | "high";

  requester: {
    id: string;
    displayName: string;
    agencyName: string;
  };

  status: RequestStatus;
}

export interface StatusCounts {
  unread: number;
  open: number;
  in_process: number;
  need_reply: number;
  closed: number;
}

export interface PaginationInfo {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
