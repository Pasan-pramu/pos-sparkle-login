import { DollarSign, FileText, AlertTriangle, Users } from "lucide-react";
import { motion } from "framer-motion";

const kpis = [
  {
    label: "Today's Revenue",
    value: "Rs. 284,500",
    icon: DollarSign,
    trend: "+12.5%",
    trendUp: true,
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
  },
  {
    label: "Total Invoices Today",
    value: "142",
    icon: FileText,
    trend: "+8 vs yesterday",
    trendUp: true,
    iconBg: "bg-pos-accent/10",
    iconColor: "text-pos-accent",
  },
  {
    label: "Low Stock Alerts",
    value: "7",
    icon: AlertTriangle,
    trend: "3 critical",
    trendUp: false,
    iconBg: "bg-red-500/10",
    iconColor: "text-red-400",
    urgent: true,
  },
  {
    label: "Active Cashiers",
    value: "5",
    icon: Users,
    trend: "All branches",
    trendUp: true,
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
    pulse: true,
  },
];

const KPICards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {kpis.map((kpi, i) => (
      <motion.div
        key={kpi.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        className="dash-card p-5"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-pos-muted text-xs mb-1">{kpi.label}</p>
            <p className="text-white text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
          <div className={`p-2.5 rounded-lg ${kpi.iconBg} relative`}>
            <kpi.icon size={20} className={kpi.iconColor} />
            {kpi.pulse && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            )}
            {kpi.urgent && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center animate-pulse">!</span>
            )}
          </div>
        </div>
        <p className={`text-xs mt-3 ${kpi.trendUp ? "text-green-400" : "text-red-400"}`}>
          {kpi.trendUp ? "↑" : "↓"} {kpi.trend}
        </p>
      </motion.div>
    ))}
  </div>
);

export default KPICards;
