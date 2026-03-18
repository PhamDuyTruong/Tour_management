import type { TourDto } from "@/lib/api/client";

interface TourCardProps {
  tour: TourDto;
}

export function TourCard({ tour }: TourCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-100">
      <h3 className="font-semibold text-gray-900">{tour.name}</h3>
      <p className="text-gray-600 text-sm mt-1">
        <span className="font-medium">{formatPrice(tour.price)}</span>
        <span className="mx-2">·</span>
        <span>{tour.city}</span>
      </p>
    </div>
  );
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}
