import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

const kpis = [
  { label: "Total Revenue", value: "LKR 5.6M", color: "text-green-400", bg: "bg-green-500/10", trend: "+12.5%", up: true },
  { label: "Total Invoices", value: "796", color: "text-blue-400", bg: "bg-blue-500/10", trend: "+8.3%", up: true },
  { label: "Avg Order Value", value: "LKR 7,035", color: "text-purple-400", bg: "bg-purple-500/10", trend: "+2.1%", up: true },
  { label: "Total Items Sold", value: "2,847", color: "text-orange-400", bg: "bg-orange-500/10", trend: "-1.4%", up: false },
  { label: "Top Branch", value: "Colombo", color: "text-red-400", bg: "bg-red-500/10", badge: "Branch 01" },
  { label: "Top Product", value: "ISO 100 Whey", color: "text-blue-400", bg: "bg-blue-500/10", badge: "284 units" },
];

const ReportsKPIRow = () => (
  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
    {kpis.map((kpi, i) => (
      <motion.div
        key={kpi.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.05 }}
        className="dash-card p-4"
      >
        <p className="text-pos-muted text-[11px] mb-1">{kpi.label}</p>
        <p className={`text-lg font-bold ${kpi.color} tabular-nums`}>{kpi.value}</p>
        {kpi.trend && (
          <div className={`flex items-center gap-1 mt-1 text-xs ${kpi.up ? "text-green-400" : "text-red-400"}`}>
            {kpi.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {kpi.trend}
          </div>
        )}
        {kpi.badge && (
          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold ${kpi.bg} ${kpi.color}`}>{kpi.badge}</span>
        )}
      </motion.div>
    ))}
  </div>
);

export default ReportsKPIRow;
