"use client";

import { RouterProvider } from "@heroui/react";
import { useRouter } from "next/navigation";

// ============================================
// HeroUI Provider (uses RouterProvider for
// client-side navigation integration)
// ============================================

export function HeroUIAppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <RouterProvider navigate={router.push}>
      {children}
    </RouterProvider>
  );
}
