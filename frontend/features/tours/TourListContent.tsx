import type { TourDto } from "@/lib/api/client";
import { TourCard } from "./TourCard";

interface TourListContentProps {
  tours: TourDto[];
}

export function TourListContent({ tours }: TourListContentProps) {
  if (tours.length === 0) {
    return (
      <p className="text-gray-500 py-8 text-center">Chưa có tour nào.</p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <li key={tour.id}>
          <TourCard tour={tour} />
        </li>
      ))}
    </ul>
  );
}
