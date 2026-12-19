
"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import {
  getSupportMetadata,
  getSupportRequests,
  getSupportRequestDetails,
  createSupportRequest,
  type SupportRequestParams,
  type CreateSupportRequestData,
} from "@/lib/api/support";

export function useSupportMetadata() {
  return useQuery({
    queryKey: ["support", "metadata"],
    queryFn: getSupportMetadata,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSupportRequests(
  params: SupportRequestParams
) {
  return useQuery({
    queryKey: ["support", "requests", params],
    queryFn: () => getSupportRequests(params),
    placeholderData: keepPreviousData,
  });
}

export function useSupportRequestDetails(id: string) {
  return useQuery({
    queryKey: ["support", "request", id],
    queryFn: () => getSupportRequestDetails(id),
    enabled: Boolean(id),
  });
}

export function useCreateSupportRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSupportRequestData) =>
      createSupportRequest(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["support", "requests"],
      });
    },
  });
}
