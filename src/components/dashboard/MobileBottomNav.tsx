import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Monitor, Package, FileText, BarChart3, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const items = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Monitor, label: "POS", path: "/pos" },
  { icon: Package, label: "Inventory", path: "/inventory" },
  { icon: FileText, label: "Invoices", path: "/dashboard" },
  { icon: BarChart3, label: "Reports", path: "/reports" },
];

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-pos-bg border-t border-pos-border flex justify-around items-center h-16 z-40">
      {items.map((item) => (
        <button
          key={item.label}
          onClick={() => navigate(item.path)}
          className={`flex flex-col items-center gap-1 py-2 px-3 ${
            location.pathname === item.path ? "text-pos-accent" : "text-pos-text-secondary"
          }`}
        >
          <item.icon size={20} />
          <span className="text-[10px]">{item.label}</span>
        </button>
      ))}
      <button
        onClick={toggleTheme}
        className="flex flex-col items-center gap-1 py-2 px-3 text-pos-text-secondary"
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
        <span className="text-[10px]">{isDark ? "Light" : "Dark"}</span>
      </button>
    </div>
  );
};

export default MobileBottomNav;
