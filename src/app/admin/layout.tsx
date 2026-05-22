import { AdminNav } from "@/components/admin/AdminNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <AdminNav />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Spacer for mobile top bar */}
        <div className="md:hidden h-14 shrink-0" />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
