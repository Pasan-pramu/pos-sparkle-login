import { useState } from "react";
import { TrendingUp, TrendingDown, Star } from "lucide-react";
import { productPerformance, branchComparison, cashierPerformance, lowStockReport } from "@/data/reportsData";

const tabNames = ["Product Performance", "Branch Comparison", "Cashier Performance", "Low Stock Report"];

const ReportsTables = () => {
  const [tab, setTab] = useState(0);

  return (
    <div className="space-y-4">
      {/* Tab Bar */}
      <div className="flex gap-1 overflow-x-auto border-b border-[hsl(216_44%_24%)] pb-0">
        {tabNames.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-[1px] ${
              tab === i ? "border-pos-accent text-white" : "border-transparent text-gray-500 hover:text-gray-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
        {tab === 0 && <ProductTable />}
        {tab === 1 && <BranchTable />}
        {tab === 2 && <CashierTable />}
        {tab === 3 && <LowStockTable />}
      </div>
    </div>
  );
};

const ProductTable = () => (
  <table className="w-full text-sm">
    <thead>
      <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
        <th className="text-left px-4 py-3">Product</th>
        <th className="text-left px-4 py-3 hidden md:table-cell">Category</th>
        <th className="text-center px-3 py-3">Units</th>
        <th className="text-right px-4 py-3 hidden md:table-cell">Revenue</th>
        <th className="text-center px-3 py-3 hidden lg:table-cell">Margin</th>
        <th className="text-center px-3 py-3">Trend</th>
        <th className="text-center px-3 py-3 hidden lg:table-cell">Branch Split</th>
      </tr>
    </thead>
    <tbody>
      {productPerformance.map((p, idx) => {
        const max = Math.max(p.b1, p.b2, p.b3);
        return (
          <tr key={p.name} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
            <td className="px-4 py-3 text-white font-medium">{p.name}</td>
            <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{p.category}</td>
            <td className="px-3 py-3 text-center text-white tabular-nums">{p.units}</td>
            <td className="px-4 py-3 text-right text-white tabular-nums hidden md:table-cell">LKR {(p.revenue / 1000).toFixed(0)}K</td>
            <td className="px-3 py-3 text-center text-green-400 tabular-nums hidden lg:table-cell">{p.margin}%</td>
            <td className="px-3 py-3 text-center">
              <span className={`inline-flex items-center gap-0.5 text-xs ${p.trend >= 0 ? "text-green-400" : "text-red-400"}`}>
                {p.trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(p.trend)}%
              </span>
            </td>
            <td className="px-3 py-3 hidden lg:table-cell">
              <div className="flex gap-0.5 h-3">
                <div className="bg-red-500/60 rounded-l" style={{ width: `${(p.b1 / max) * 33}%` }} />
                <div className="bg-blue-500/60" style={{ width: `${(p.b2 / max) * 33}%` }} />
                <div className="bg-green-500/60 rounded-r" style={{ width: `${(p.b3 / max) * 33}%` }} />
              </div>
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

const BranchTable = () => (
  <table className="w-full text-sm">
    <thead>
      <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
        <th className="text-left px-4 py-3">Branch</th>
        <th className="text-right px-4 py-3">Revenue</th>
        <th className="text-center px-3 py-3 hidden md:table-cell">Invoices</th>
        <th className="text-right px-4 py-3 hidden md:table-cell">Avg Order</th>
        <th className="text-left px-4 py-3 hidden lg:table-cell">Top Product</th>
        <th className="text-center px-3 py-3">Growth</th>
      </tr>
    </thead>
    <tbody>
      {branchComparison.map((b, idx) => (
        <tr key={b.branch} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors border-l-3`} style={{ borderLeftColor: b.color, borderLeftWidth: 3 }}>
          <td className="px-4 py-3">
            <span className="text-white font-medium">{b.branch}</span>
          </td>
          <td className="px-4 py-3 text-right text-white font-semibold tabular-nums">LKR {(b.revenue / 1000).toFixed(0)}K</td>
          <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden md:table-cell">{b.invoices}</td>
          <td className="px-4 py-3 text-right text-gray-400 tabular-nums hidden md:table-cell">LKR {b.avgOrder.toLocaleString()}</td>
          <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{b.topProduct}</td>
          <td className="px-3 py-3 text-center">
            <span className="text-green-400 text-xs flex items-center justify-center gap-0.5">
              <TrendingUp size={12} /> {b.growth}%
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const CashierTable = () => (
  <table className="w-full text-sm">
    <thead>
      <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
        <th className="text-left px-4 py-3">Cashier</th>
        <th className="text-center px-3 py-3">Branch</th>
        <th className="text-right px-4 py-3">Total Sales</th>
        <th className="text-center px-3 py-3 hidden md:table-cell">Invoices</th>
        <th className="text-right px-4 py-3 hidden md:table-cell">Avg/Invoice</th>
        <th className="text-center px-3 py-3">Rating</th>
      </tr>
    </thead>
    <tbody>
      {cashierPerformance.map((c, idx) => (
        <tr key={c.name} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
          <td className="px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{ backgroundColor: c.color + "40" }}>
                {c.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <span className="text-white font-medium">{c.name}</span>
            </div>
          </td>
          <td className="px-3 py-3 text-center">
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ backgroundColor: c.color + "20", color: c.color }}>{c.branch}</span>
          </td>
          <td className="px-4 py-3 text-right text-white tabular-nums">LKR {(c.sales / 1000).toFixed(0)}K</td>
          <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden md:table-cell">{c.invoices}</td>
          <td className="px-4 py-3 text-right text-gray-400 tabular-nums hidden md:table-cell">LKR {c.avg.toLocaleString()}</td>
          <td className="px-3 py-3 text-center">
            <div className="flex items-center justify-center gap-1">
              <Star size={12} className="text-yellow-500 fill-yellow-500" />
              <span className="text-yellow-500 text-xs tabular-nums">{c.rating}</span>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const LowStockTable = () => (
  <table className="w-full text-sm">
    <thead>
      <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
        <th className="text-left px-4 py-3">Product</th>
        <th className="text-left px-4 py-3 hidden md:table-cell">Variants</th>
        <th className="text-center px-3 py-3">Branch</th>
        <th className="text-center px-3 py-3">Qty</th>
        <th className="text-center px-3 py-3 hidden md:table-cell">Reorder</th>
        <th className="text-center px-3 py-3 hidden md:table-cell">Suggested</th>
        <th className="text-center px-3 py-3">Action</th>
      </tr>
    </thead>
    <tbody>
      {lowStockReport.map((item, idx) => (
        <tr key={`${item.name}-${item.branch}-${idx}`} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
          <td className="px-4 py-3 text-white font-medium">{item.name}</td>
          <td className="px-4 py-3 text-gray-400 text-xs hidden md:table-cell">{item.variants}</td>
          <td className="px-3 py-3 text-center">
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ backgroundColor: item.color + "20", color: item.color }}>{item.branch}</span>
          </td>
          <td className={`px-3 py-3 text-center font-semibold tabular-nums ${item.qty === 0 ? "text-red-400" : "text-orange-400"}`}>{item.qty}</td>
          <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden md:table-cell">{item.reorder}</td>
          <td className="px-3 py-3 text-center text-white tabular-nums hidden md:table-cell">{item.suggested}</td>
          <td className="px-3 py-3 text-center">
            <button className="px-3 py-1 rounded-lg bg-pos-accent/15 text-pos-accent text-xs font-medium hover:bg-pos-accent/25 transition-colors">
              Order Now
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default ReportsTables;
