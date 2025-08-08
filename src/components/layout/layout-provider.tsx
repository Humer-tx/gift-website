
"use client";

import { usePathname } from 'next/navigation'
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AdminLayout } from "@/components/layout/admin-layout";

export function LayoutProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (isAdminPage) {
    return <AdminLayout>{children}</AdminLayout>
  }

  if (isAuthPage) {
    return (
      <main className="flex-1">{children}</main>
    )
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
