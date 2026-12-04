import { type ReactNode, Suspense } from "react";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <main className="zonos-account-page grid min-h-svh place-items-center px-4 pt-28 pb-16">
      <Suspense fallback={<p role="status">Loading…</p>}>{children}</Suspense>
    </main>
  );
}
