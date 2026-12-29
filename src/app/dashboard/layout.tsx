export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <aside>
        Dashboard Sidebar
      </aside>

      <main>
        {children}
      </main>
    </div>
  );
}