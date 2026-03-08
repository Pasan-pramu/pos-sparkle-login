import { useState } from "react";
import { Download, ChevronDown } from "lucide-react";

const dateRanges = ["Today", "This Week", "This Month", "Custom"];
const branchChips = [
  { label: "Branch 01", color: "bg-red-500/15 text-red-400 border-red-500/30", activeColor: "bg-red-500/30 ring-1 ring-red-500/50" },
  { label: "Branch 02", color: "bg-blue-500/15 text-blue-400 border-blue-500/30", activeColor: "bg-blue-500/30 ring-1 ring-blue-500/50" },
  { label: "Branch 03", color: "bg-green-500/15 text-green-400 border-green-500/30", activeColor: "bg-green-500/30 ring-1 ring-green-500/50" },
];

const ReportsFilterBar = () => {
  const [dateRange, setDateRange] = useState("This Week");
  const [activeBranches, setActiveBranches] = useState([0, 1, 2]);
  const [exportOpen, setExportOpen] = useState(false);

  const toggleBranch = (i: number) => {
    setActiveBranches((prev) =>
      prev.includes(i) ? prev.filter((b) => b !== i) : [...prev, i]
    );
  };

  return (
    <div className="sticky top-0 z-10 bg-[hsl(220_40%_6%)] pb-2 flex flex-wrap items-center gap-3">
      {/* Date Range Pills */}
      <div className="flex gap-1 bg-pos-card rounded-lg p-1">
        {dateRanges.map((d) => (
          <button
            key={d}
            onClick={() => setDateRange(d)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              dateRange === d ? "bg-pos-accent text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Branch Chips */}
      <div className="flex gap-2">
        {branchChips.map((b, i) => (
          <button
            key={i}
            onClick={() => toggleBranch(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              activeBranches.includes(i) ? b.activeColor : `${b.color} opacity-50`
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Export */}
      <div className="relative ml-auto">
        <button
          onClick={() => setExportOpen(!exportOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[hsl(216_44%_24%)] text-white text-sm hover:bg-pos-card transition-colors"
        >
          <Download size={14} /> Export <ChevronDown size={12} />
        </button>
        {exportOpen && (
          <div className="absolute right-0 mt-1 w-40 bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg shadow-xl z-20 overflow-hidden">
            <button className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-pos-bg transition-colors">Export PDF</button>
            <button className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-pos-bg transition-colors">Export Excel</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsFilterBar;
