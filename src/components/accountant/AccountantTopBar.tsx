import { Download, Menu } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

interface Props {
  onToggleSidebar: () => void;
}

const AccountantTopBar = ({ onToggleSidebar }: Props) => {
  return (
    <header className="sticky top-0 z-30 bg-pos-topbar border-b border-pos-border px-4 lg:px-6 h-14 flex items-center gap-4 shadow-sm dark:shadow-none">
      <button onClick={onToggleSidebar} className="md:hidden text-pos-text-secondary hover:text-pos-text">
        <Menu size={22} />
      </button>

      <div className="flex-1">
        <span className="text-pos-text text-sm font-medium">All Branches</span>
        <span className="text-pos-muted text-xs ml-2 hidden sm:inline">Read-only access</span>
      </div>

      <div className="hidden sm:block">
        <ThemeToggle />
      </div>
      <div className="sm:hidden">
        <ThemeToggle compact />
      </div>

      <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(280_67%_55%)] text-white text-sm font-medium hover:bg-[hsl(280_67%_60%)] transition-colors">
        <Download size={16} />
        <span className="hidden sm:inline">Export</span>
      </button>
    </header>
  );
};

export default AccountantTopBar;
