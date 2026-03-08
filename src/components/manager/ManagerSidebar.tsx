import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Monitor, Package, FileText, BarChart3, Users,
  BadgePercent, LogOut, ChevronLeft, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/manager" },
  { icon: Monitor, label: "POS Terminal", path: "/pos" },
  { icon: Package, label: "My Branch Stock", path: "/inventory" },
  { icon: FileText, label: "Invoices", path: "/manager" },
  { icon: Users, label: "Staff on Duty", path: "/manager" },
  { icon: BarChart3, label: "My Reports", path: "/reports" },
  { icon: BadgePercent, label: "Discount Approvals", path: "/manager" },
];

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

const ManagerSidebar = ({ collapsed, onToggle }: Props) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className={cn(
        "h-screen sticky top-0 flex flex-col bg-pos-bg border-r border-pos-border transition-all duration-300 dark:shadow-none shadow-sm",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="p-4 flex items-center gap-3 border-b border-pos-border">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
          POS
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-pos-text font-semibold text-sm">POSSystem.lk</h1>
            <p className="text-pos-muted text-[10px]">Manager Panel</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path && item.label === "Dashboard"
            ? location.pathname === "/manager"
            : location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors relative",
                isActive
                  ? "bg-pos-card text-pos-text dark:bg-pos-card bg-[hsl(210_40%_95%)]"
                  : "text-pos-text-secondary hover:bg-pos-hover hover:text-pos-text"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-blue-500 rounded-r-full" />
              )}
              <item.icon size={20} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
              {item.label === "Discount Approvals" && !collapsed && (
                <span className="ml-auto bg-orange-500/20 text-orange-400 text-[10px] font-bold px-1.5 py-0.5 rounded-full">2</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="mx-2 mb-2 p-2 rounded-lg text-pos-text-secondary hover:bg-pos-hover hover:text-pos-text transition-colors flex items-center justify-center"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      {/* User */}
      <div className="p-3 border-t border-pos-border flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-semibold shrink-0">
          NS
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-pos-text text-sm font-medium truncate">Nuwan Silva</p>
            <span className="inline-block text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400">Manager</span>
          </div>
        )}
        {!collapsed && (
          <button className="text-pos-text-secondary hover:text-pos-text transition-colors">
            <LogOut size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default ManagerSidebar;
