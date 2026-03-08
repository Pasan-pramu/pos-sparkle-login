import { LayoutDashboard, Monitor, Package, FileText, BarChart3 } from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Monitor, label: "POS" },
  { icon: Package, label: "Inventory" },
  { icon: FileText, label: "Invoices" },
  { icon: BarChart3, label: "Reports" },
];

const MobileBottomNav = () => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 bg-pos-bg border-t border-[hsl(216_44%_24%)] flex justify-around items-center h-16 z-40">
    {items.map((item) => (
      <button
        key={item.label}
        className={`flex flex-col items-center gap-1 py-2 px-3 ${
          item.active ? "text-pos-accent" : "text-gray-500"
        }`}
      >
        <item.icon size={20} />
        <span className="text-[10px]">{item.label}</span>
      </button>
    ))}
  </div>
);

export default MobileBottomNav;
