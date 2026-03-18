"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchTours } from "@/lib/api/client";
import { useAppSelector } from "@/store/hooks";

export const toursQueryKey = ["tours"] as const;

export function useToursQuery() {
  const token = useAppSelector((s) => s.auth.token);

  return useQuery({
    queryKey: [...toursQueryKey, token ?? "anonymous"],
    queryFn: () => fetchTours(token),
    enabled: !!token,
  });
}
