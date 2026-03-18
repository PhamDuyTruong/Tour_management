"use client";

import { useToursQuery } from "@/features/tours/useToursQuery";
import { TourListLoading } from "@/features/tours/TourListLoading";
import { TourListError } from "@/features/tours/TourListError";
import { TourListContent } from "@/features/tours/TourListContent";

export function TourList() {
  const query = useToursQuery();

  if (query.isLoading || query.isFetching) {
    return <TourListLoading />;
  }

  if (query.isError) {
    return (
      <TourListError
        message={query.error instanceof Error ? query.error.message : "Lỗi tải danh sách tour"}
        onRetry={() => query.refetch()}
      />
    );
  }

  const tours = query.data ?? [];
  return <TourListContent tours={tours} />;
}
