import { useState } from "react";
import { Search, CheckCheck, Trash2, BellOff, Menu } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import { NotificationItem } from "@/components/notifications/NotificationPanel";
import {
  MOCK_NOTIFICATIONS, groupNotificationsByDate,
  type AppNotification, type NotificationType,
} from "@/data/notificationData";

const TYPE_FILTERS: { key: string; label: string }[] = [
  { key: "all", label: "All Types" },
  { key: "stock_alert", label: "Stock Alerts" },
  { key: "approval", label: "Approvals" },
  { key: "invoice_unlock", label: "Invoice Unlock" },
  { key: "transfer", label: "Transfers" },
  { key: "customer", label: "Customers" },
  { key: "summary", label: "Summaries" },
  { key: "system", label: "System" },
];

const BRANCHES = [
  { name: "All", color: "" },
  { name: "Colombo", color: "#EF4444" },
  { name: "Kandy", color: "#3B82F6" },
  { name: "Galle", color: "#22C55E" },
];

const Notifications = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("All");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = notifications.filter((n) => {
    if (search && !n.title.toLowerCase().includes(search.toLowerCase()) && !n.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter !== "all" && n.type !== typeFilter) return false;
    if (branchFilter !== "All" && n.branch !== branchFilter) return false;
    return true;
  });

  const groups = groupNotificationsByDate(filtered);

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const clearRead = () => setNotifications((prev) => prev.filter((n) => !n.read));
  const markRead = (id: string) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_4%)]">
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        <header className="sticky top-0 z-30 bg-[hsl(220_45%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 h-14 flex items-center gap-4">
          <button onClick={() => setMobileSidebarOpen(true)} className="md:hidden text-gray-400 hover:text-white">
            <Menu size={22} />
          </button>
          <h1 className="text-white text-lg font-bold">Notifications</h1>
          {unreadCount > 0 && (
            <span className="bg-[hsl(210_55%_45%)] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
          )}
          <div className="ml-auto flex items-center gap-2">
            <button onClick={markAllRead} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(219_38%_18%)] text-[hsl(215_20%_65%)] text-xs font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
              <CheckCheck size={14} /> Mark All Read
            </button>
            <button onClick={clearRead} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(219_38%_18%)] text-[hsl(215_20%_65%)] text-xs font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
              <Trash2 size={14} /> Clear Read
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[hsl(210_55%_45%)]/50 transition-colors"
              />
            </div>

            {/* Type filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[hsl(210_55%_45%)]/50"
            >
              {TYPE_FILTERS.map((t) => (
                <option key={t.key} value={t.key}>{t.label}</option>
              ))}
            </select>

            {/* Branch filter */}
            <div className="flex gap-1.5">
              {BRANCHES.map((b) => (
                <button
                  key={b.name}
                  onClick={() => setBranchFilter(b.name)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    branchFilter === b.name
                      ? "border-transparent text-white bg-[hsl(210_55%_45%)]/20"
                      : "border-[hsl(216_44%_24%)] text-gray-500 hover:text-white"
                  }`}
                  style={b.color && branchFilter === b.name ? { backgroundColor: `${b.color}20`, color: b.color } : {}}
                >
                  {b.color && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.color }} />}
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          {/* Grouped notifications */}
          {groups.length === 0 ? (
            <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-16 text-center">
              <div className="w-16 h-16 rounded-full bg-[hsl(220_40%_11%)] flex items-center justify-center mx-auto mb-4">
                <BellOff size={28} className="text-[hsl(215_20%_50%)]" />
              </div>
              <h3 className="text-white text-lg font-semibold mb-1">You're all caught up</h3>
              <p className="text-[hsl(215_20%_65%)] text-sm">No new notifications</p>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.label}>
                <h3 className="text-[hsl(215_20%_65%)] text-xs font-semibold uppercase tracking-wider mb-2 px-1">{group.label}</h3>
                <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
                  {group.items.map((n) => (
                    <NotificationItem key={n.id} notification={n} onMarkRead={markRead} fullWidth />
                  ))}
                </div>
              </div>
            ))
          )}

          <div className="h-8" />
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
};

export default Notifications;
