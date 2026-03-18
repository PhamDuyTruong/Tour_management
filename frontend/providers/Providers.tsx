"use client";

import { useEffect, useState } from "react";
import { Provider as ReduxProvider, useDispatch } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "@/store";
import { rehydrateFromStorage } from "@/store/authSlice";

function AuthRehydrate() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(rehydrateFromStorage());
  }, [dispatch]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      })
  );

  return (
    <ReduxProvider store={store}>
      <AuthRehydrate />
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ReduxProvider>
  );
}
