import { Bell, Search, Menu } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

interface Props {
  onToggleSidebar: () => void;
}

const ManagerTopBar = ({ onToggleSidebar }: Props) => {
  return (
    <>
      {/* Branch color bar */}
      <div className="h-1 bg-blue-500 w-full" />
      <header className="sticky top-0 z-30 bg-pos-topbar border-b border-pos-border px-4 lg:px-6 h-14 flex items-center gap-4 shadow-sm dark:shadow-none">
        <button onClick={onToggleSidebar} className="md:hidden text-pos-text-secondary hover:text-pos-text">
          <Menu size={22} />
        </button>

        {/* Branch label (no switcher) */}
        <div className="flex items-center gap-2 bg-pos-card rounded-lg px-3 py-1.5 border border-pos-border">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          <span className="text-pos-text text-sm font-medium">Branch 02 — Kandy</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pos-text-secondary" />
            <input
              placeholder="Search invoices, products..."
              className="w-full bg-pos-input border border-pos-border rounded-lg pl-9 pr-4 py-1.5 text-sm text-pos-text placeholder-pos-muted focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <div className="sm:hidden">
            <ThemeToggle compact />
          </div>
          <button className="relative text-pos-text-secondary hover:text-pos-text transition-colors">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full text-[10px] text-white flex items-center justify-center font-semibold">2</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-semibold">
            NS
          </div>
        </div>
      </header>
    </>
  );
};

export default ManagerTopBar;
