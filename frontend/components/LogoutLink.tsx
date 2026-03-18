"use client";

import Link from "next/link";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/authSlice";

export function LogoutLink({ className }: { className?: string }) {
  const dispatch = useAppDispatch();
  return (
    <Link
      href="/login"
      className={className}
      onClick={() => dispatch(logout())}
    >
      Đăng xuất
    </Link>
  );
}
