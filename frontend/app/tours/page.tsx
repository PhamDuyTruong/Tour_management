"use client";

import { useAppSelector } from "@/store/hooks";
import { TourList } from "@/features/tours/TourList";
import Link from "next/link";
import { LogoutLink } from "@/components/LogoutLink";

export default function ToursPage() {
  const token = useAppSelector((s) => s.auth.token);
  const username = useAppSelector((s) => s.auth.username);

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            Cần đăng nhập
          </h1>
          <p className="text-gray-600 mb-4">
            Vui lòng đăng nhập để xem danh sách tour.
          </p>
          <Link
            href="/login"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Đăng nhập
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Quản lý Tour</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{username}</span>
            <LogoutLink className="text-sm text-blue-600 hover:underline" />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          Danh sách tour
        </h2>
        <TourList />
      </main>
    </div>
  );
}
