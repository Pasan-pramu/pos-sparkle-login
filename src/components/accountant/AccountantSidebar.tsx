import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard, BarChart3, Receipt, Users2, FileSpreadsheet,
  ScrollText, LogOut, ChevronLeft, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Financial Overview", path: "/accountant" },
  { icon: BarChart3, label: "Sales Reports", path: "/accountant", section: "revenue" },
  { icon: Receipt, label: "Expense Tracking", path: "/accountant", section: "expenses" },
  { icon: Users2, label: "Payroll", path: "/accountant", section: "payroll" },
  { icon: FileSpreadsheet, label: "VAT Reports", path: "/accountant", section: "vat" },
  { icon: ScrollText, label: "Audit Trail", path: "/accountant", section: "audit" },
];

interface Props {
  collapsed: boolean;
  onToggle: () => void;
  onNavigateSection?: (section: string) => void;
}

const AccountantSidebar = ({ collapsed, onToggle, onNavigateSection }: Props) => {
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
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[hsl(280_67%_55%)] to-[hsl(280_67%_35%)] flex items-center justify-center text-white font-bold text-sm shrink-0">
          POS
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-pos-text font-semibold text-sm">POSSystem.lk</h1>
            <p className="text-pos-muted text-[10px]">Finance Panel</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === "/accountant" && item.label === "Financial Overview";
          return (
            <button
              key={item.label}
              onClick={() => {
                navigate(item.path);
                if (item.section && onNavigateSection) {
                  onNavigateSection(item.section);
                }
              }}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors relative",
                isActive
                  ? "bg-pos-card text-pos-text dark:bg-pos-card bg-[hsl(210_40%_95%)]"
                  : "text-pos-text-secondary hover:bg-pos-hover hover:text-pos-text"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[hsl(280_67%_55%)] rounded-r-full" />
              )}
              <item.icon size={20} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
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
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[hsl(280_67%_55%)] to-[hsl(280_67%_35%)] flex items-center justify-center text-white text-xs font-semibold shrink-0">
          AP
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-pos-text text-sm font-medium truncate">Ashan Perera</p>
            <span className="inline-block text-[10px] px-1.5 py-0.5 rounded bg-[hsl(280_67%_55%)]/20 text-[hsl(280_67%_65%)]">Accountant</span>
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

export default AccountantSidebar;
