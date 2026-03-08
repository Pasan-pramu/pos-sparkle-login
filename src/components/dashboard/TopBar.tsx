import { Bell, Search, ChevronDown, Menu } from "lucide-react";

interface Props {
  onToggleSidebar: () => void;
}

const branches = [
  { name: "All Branches", color: "bg-pos-accent" },
  { name: "Branch 01 · Colombo", color: "bg-red-500" },
  { name: "Branch 02 · Kandy", color: "bg-blue-500" },
  { name: "Branch 03 · Galle", color: "bg-green-500" },
];

const TopBar = ({ onToggleSidebar }: Props) => {
  return (
    <header className="sticky top-0 z-30 bg-[hsl(220_45%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 h-14 flex items-center gap-4">
      <button onClick={onToggleSidebar} className="md:hidden text-gray-400 hover:text-white">
        <Menu size={22} />
      </button>

      {/* Branch Selector */}
      <div className="hidden sm:flex items-center gap-2 bg-pos-card rounded-lg px-3 py-1.5 border border-[hsl(216_44%_24%)] cursor-pointer hover:border-pos-accent/50 transition-colors">
        <span className="w-2 h-2 rounded-full bg-pos-accent" />
        <span className="text-white text-sm">All Branches</span>
        <ChevronDown size={14} className="text-gray-500" />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            placeholder="Search products, invoices..."
            className="w-full bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-4 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pos-accent/50 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Notifications */}
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-semibold">3</span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pos-accent to-pos-accent-end flex items-center justify-center text-white text-xs font-semibold">
            SA
          </div>
          <ChevronDown size={14} className="text-gray-500 hidden sm:block" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
