"use client";

import { HeroUIAppProvider } from "./heroui-provider";
import { QueryProvider } from "./query-provider";
import { Toaster } from "sonner";

// ============================================
// Root Provider - Composes all providers
// ============================================

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <HeroUIAppProvider>
        {children}
        <Toaster richColors position="top-right" closeButton />
      </HeroUIAppProvider>
    </QueryProvider>
  );
}
