import { Download, Menu } from "lucide-react";

interface Props {
  onToggleSidebar: () => void;
}

const AccountantTopBar = ({ onToggleSidebar }: Props) => {
  return (
    <header className="sticky top-0 z-30 bg-[hsl(220_45%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 h-14 flex items-center gap-4">
      <button onClick={onToggleSidebar} className="md:hidden text-gray-400 hover:text-white">
        <Menu size={22} />
      </button>

      <div className="flex-1">
        <span className="text-white text-sm font-medium">All Branches</span>
        <span className="text-[hsl(215_20%_65%)] text-xs ml-2 hidden sm:inline">Read-only access</span>
      </div>

      <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(280_67%_55%)] text-white text-sm font-medium hover:bg-[hsl(280_67%_60%)] transition-colors">
        <Download size={16} />
        <span className="hidden sm:inline">Export</span>
      </button>
    </header>
  );
};

export default AccountantTopBar;
