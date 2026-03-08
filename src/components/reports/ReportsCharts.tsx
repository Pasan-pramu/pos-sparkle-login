import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell,
  BarChart, Bar,
} from "recharts";
import { revenueOverTime, paymentMethodData, topProducts, hourlyHeatmap } from "@/data/reportsData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-semibold tabular-nums">
          {p.name}: LKR {(p.value / 1000).toFixed(0)}K
        </p>
      ))}
    </div>
  );
};

const BarTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-white font-medium">{d.name}</p>
      <p className="text-gray-400">Units: {d.units}</p>
      <p className="text-gray-400">Revenue: LKR {(d.revenue / 1000).toFixed(0)}K</p>
    </div>
  );
};

const heatmapIntensity = (val: number) => {
  if (val < 20) return "bg-[hsl(220_40%_11%)]";
  if (val < 40) return "bg-pos-accent/20";
  if (val < 60) return "bg-pos-accent/40";
  if (val < 80) return "bg-pos-accent/60";
  return "bg-blue-400/80";
};

const ReportsCharts = () => {
  const [hoveredCell, setHoveredCell] = useState<{ hour: number; branch: string; val: number } | null>(null);
  const totalPayments = paymentMethodData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Revenue Over Time */}
      <div className="dash-card p-4 lg:col-span-2">
        <h3 className="text-white font-semibold text-sm mb-4">Revenue Over Time</h3>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(216, 44%, 24%)" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="branch1" name="Branch 01" stroke="#E53935" fill="#E53935" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="branch2" name="Branch 02" stroke="#1E88E5" fill="#1E88E5" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="branch3" name="Branch 03" stroke="#43A047" fill="#43A047" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payment Methods Donut */}
      <div className="dash-card p-4">
        <h3 className="text-white font-semibold text-sm mb-4">Sales by Payment Method</h3>
        <div className="h-[250px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={paymentMethodData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {paymentMethodData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={(val: number) => `${val}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-white text-lg font-bold">{totalPayments}%</p>
              <p className="text-gray-500 text-[10px]">Total</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          {paymentMethodData.map((d) => (
            <div key={d.name} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
              <span className="text-gray-400 text-[11px]">{d.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top 10 Products */}
      <div className="dash-card p-4">
        <h3 className="text-white font-semibold text-sm mb-4">Top 10 Best-Selling Products</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topProducts} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(216, 44%, 24%)" horizontal={false} />
              <XAxis type="number" stroke="#64748b" fontSize={11} />
              <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={10} width={100} />
              <Tooltip content={<BarTooltip />} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(210, 55%, 26%)" />
                  <stop offset="100%" stopColor="hsl(210, 55%, 45%)" />
                </linearGradient>
              </defs>
              <Bar dataKey="units" fill="url(#barGrad)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hourly Sales Heatmap */}
      <div className="dash-card p-4 lg:col-span-2">
        <h3 className="text-white font-semibold text-sm mb-4">Hourly Sales Heatmap</h3>
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="flex items-center gap-0.5 mb-1 pl-24">
              {Array.from({ length: 24 }, (_, i) => (
                <div key={i} className="flex-1 text-center text-[9px] text-gray-500">{String(i).padStart(2, "0")}</div>
              ))}
            </div>
            {(["branch1", "branch2", "branch3"] as const).map((branch) => {
              const label = branch === "branch1" ? "Branch 01" : branch === "branch2" ? "Branch 02" : "Branch 03";
              const color = branch === "branch1" ? "text-red-400" : branch === "branch2" ? "text-blue-400" : "text-green-400";
              return (
                <div key={branch} className="flex items-center gap-0.5 mb-0.5">
                  <div className={`w-24 text-xs font-medium ${color} shrink-0`}>{label}</div>
                  {hourlyHeatmap.map((h) => (
                    <div
                      key={h.hour}
                      className={`flex-1 h-7 rounded-sm ${heatmapIntensity(h[branch])} cursor-pointer transition-colors relative`}
                      onMouseEnter={() => setHoveredCell({ hour: h.hour, branch: label, val: h[branch] })}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      {hoveredCell?.hour === h.hour && hoveredCell?.branch === label && (
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-pos-card border border-[hsl(216_44%_24%)] rounded px-2 py-1 text-[10px] text-white whitespace-nowrap z-10 shadow-xl">
                          {label} · {String(h.hour).padStart(2, "0")}:00 · {h[branch as keyof typeof h]}%
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsCharts;
