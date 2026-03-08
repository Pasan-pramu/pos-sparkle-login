import { Bell, Search, Menu } from "lucide-react";

interface Props {
  onToggleSidebar: () => void;
}

const ManagerTopBar = ({ onToggleSidebar }: Props) => {
  return (
    <>
      {/* Branch color bar */}
      <div className="h-1 bg-blue-500 w-full" />
      <header className="sticky top-0 z-30 bg-[hsl(220_45%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 h-14 flex items-center gap-4">
        <button onClick={onToggleSidebar} className="md:hidden text-gray-400 hover:text-white">
          <Menu size={22} />
        </button>

        {/* Branch label (no switcher) */}
        <div className="flex items-center gap-2 bg-pos-card rounded-lg px-3 py-1.5 border border-[hsl(216_44%_24%)]">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          <span className="text-white text-sm font-medium">Branch 02 — Kandy</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              placeholder="Search invoices, products..."
              className="w-full bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-4 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button className="relative text-gray-400 hover:text-white transition-colors">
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
