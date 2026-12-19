const BASE_URL = "https://ababilb2b.ir";

export interface SupportRequestParams {
  category?: "flight" | "hotel" | "rail" | "other";
  status?: "open" | "in_process" | "need_reply" | "closed";
  unread?: boolean;
  priority?: "low" | "medium" | "high";
  type?: string;
  reference?: string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  pageSize?: number;
  sortBy?: "createdAt" | "updatedAt" | "priority" | "reference";
  sortDirection?: "asc" | "desc";
  scenario?: "slow" | "empty" | "error" | "rate_limit";
}

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const responseText = await response.text();

  let responseData: unknown;

  try {
    responseData = responseText ? JSON.parse(responseText) : null;
  } catch {
    responseData = responseText;
  }

  if (!response.ok) {
    console.error("API Error:", {
      status: response.status,
      statusText: response.statusText,
      endpoint,
      response: responseData,
    });

    const errorMessage =
      typeof responseData === "object" &&
      responseData !== null &&
      "message" in responseData
        ? String(responseData.message)
        : typeof responseData === "string"
          ? responseData
          : response.statusText;

    throw new Error(
      `API Error: ${response.status} ${response.statusText} - ${errorMessage}`,
    );
  }

  return responseData as T;
}

export function getSupportMetadata() {
  return apiFetch<unknown>("/api/mock/support/metadata");
}

export function getSupportRequests(params: SupportRequestParams) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const queryString = searchParams.toString();

  console.log("Support Requests URL:", queryString);

  return apiFetch<unknown>(
    `/api/mock/support/requests${queryString ? `?${queryString}` : ""}`,
  );
}

export function getSupportRequestDetails(id: string) {
  return apiFetch<unknown>(
    `/api/mock/support/requests/${encodeURIComponent(id)}`,
  );
}

export interface CreateSupportRequestData {
  category: "flight" | "hotel" | "rail" | "other";
  type: string;
  priority: "low" | "medium" | "high";
  poNumber: string;
  subject: string;
  description: string;
}

export function createSupportRequest(data: CreateSupportRequestData) {
  return apiFetch<unknown>("/api/mock/support/requests", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
