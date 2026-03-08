import { useState } from "react";
import { Bell, Search, ChevronDown, Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import NotificationPanel from "@/components/notifications/NotificationPanel";
import ThemeToggle from "@/components/ThemeToggle";

interface Props {
  onToggleSidebar: () => void;
}

const TopBar = ({ onToggleSidebar }: Props) => {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-pos-topbar border-b border-pos-border px-4 lg:px-6 h-14 flex items-center gap-4 shadow-sm dark:shadow-none">
        <button onClick={onToggleSidebar} className="md:hidden text-pos-text-secondary hover:text-pos-text">
          <Menu size={22} />
        </button>

        {/* Branch Selector */}
        <div className="hidden sm:flex items-center gap-2 bg-pos-card rounded-lg px-3 py-1.5 border border-pos-border cursor-pointer hover:border-pos-accent/50 transition-colors">
          <span className="w-2 h-2 rounded-full bg-pos-accent" />
          <span className="text-pos-text text-sm">All Branches</span>
          <ChevronDown size={14} className="text-pos-text-secondary" />
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pos-text-secondary" />
            <input
              placeholder="Search products, invoices..."
              className="w-full bg-pos-input border border-pos-border rounded-lg pl-9 pr-4 py-1.5 text-sm text-pos-text placeholder-pos-muted focus:outline-none focus:border-pos-accent/50 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {/* Theme Toggle */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <div className="sm:hidden">
            <ThemeToggle compact />
          </div>

          {/* Notifications */}
          <button
            onClick={() => setNotifOpen(true)}
            className="relative text-pos-text-secondary hover:text-pos-text transition-colors"
          >
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-semibold">4</span>
          </button>

          {/* User Avatar */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pos-accent to-pos-accent-end flex items-center justify-center text-white text-xs font-semibold">
              SA
            </div>
            <ChevronDown size={14} className="text-pos-text-secondary hidden sm:block" />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {notifOpen && <NotificationPanel open={notifOpen} onClose={() => setNotifOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export default TopBar;
