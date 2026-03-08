import { motion } from "framer-motion";

const branches = [
  {
    name: "Branch 01",
    city: "Colombo",
    color: "#E53935",
    sales: "Rs. 124,300",
    invoices: 58,
    cashier: "Nimal P.",
    stockHealth: 72,
  },
  {
    name: "Branch 02",
    city: "Kandy",
    color: "#1E88E5",
    sales: "Rs. 98,200",
    invoices: 45,
    cashier: "Kasun M.",
    stockHealth: 85,
  },
  {
    name: "Branch 03",
    city: "Galle",
    color: "#43A047",
    sales: "Rs. 62,000",
    invoices: 39,
    cashier: "Dilshan R.",
    stockHealth: 58,
  },
];

const BranchOverview = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {branches.map((b, i) => (
      <motion.div
        key={b.name}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 + i * 0.1 }}
        className="dash-card p-5 border-l-[3px] relative overflow-hidden"
        style={{ borderLeftColor: b.color, boxShadow: `inset 4px 0 12px -4px ${b.color}33` }}
      >
        <h3 className="text-white font-semibold text-sm">
          {b.name} <span className="text-pos-muted font-normal">· {b.city}</span>
        </h3>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-pos-muted">Sales Today</span>
            <span className="text-white font-medium tabular-nums">{b.sales}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-pos-muted">Invoices</span>
            <span className="text-white tabular-nums">{b.invoices}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-pos-muted">Active Cashier</span>
            <span className="text-white">{b.cashier}</span>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-pos-muted">Stock Health</span>
            <span className="text-white tabular-nums">{b.stockHealth}%</span>
          </div>
          <div className="h-1.5 bg-[hsl(220_40%_11%)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${b.stockHealth}%`, backgroundColor: b.color }}
            />
          </div>
        </div>
        <button className="mt-4 text-xs font-medium hover:underline" style={{ color: b.color }}>
          View Details →
        </button>
      </motion.div>
    ))}
  </div>
);

export default BranchOverview;
