import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell,
} from "recharts";

const salesData = [
  { day: "Mon", branch1: 42000, branch2: 38000, branch3: 25000 },
  { day: "Tue", branch1: 55000, branch2: 42000, branch3: 30000 },
  { day: "Wed", branch1: 48000, branch2: 45000, branch3: 28000 },
  { day: "Thu", branch1: 62000, branch2: 38000, branch3: 35000 },
  { day: "Fri", branch1: 58000, branch2: 52000, branch3: 32000 },
  { day: "Sat", branch1: 75000, branch2: 60000, branch3: 45000 },
  { day: "Sun", branch1: 68000, branch2: 55000, branch3: 40000 },
];

const topProducts = [
  { name: "Whey Protein 2kg", sales: 84 },
  { name: "Creatine Mono 500g", sales: 67 },
  { name: "BCAA Powder", sales: 52 },
  { name: "Pre-Workout Mix", sales: 45 },
  { name: "Omega-3 Fish Oil", sales: 38 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-white font-medium mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.stroke }}>
          {p.name}: Rs. {(p.value / 1000).toFixed(0)}k
        </p>
      ))}
    </div>
  );
};

const ChartsSection = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
    {/* Sales Trend */}
    <div className="dash-card p-5">
      <h3 className="text-white font-semibold text-sm mb-4">Sales Trend — Last 7 Days</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={salesData}>
            <CartesianGrid stroke="hsl(216 44% 24% / 0.5)" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 12 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="branch1" stroke="#E53935" name="Colombo" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="branch2" stroke="#1E88E5" name="Kandy" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="branch3" stroke="#43A047" name="Galle" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 justify-center">
        {[{ label: "Colombo", color: "#E53935" }, { label: "Kandy", color: "#1E88E5" }, { label: "Galle", color: "#43A047" }].map(l => (
          <div key={l.label} className="flex items-center gap-1.5 text-xs text-pos-muted">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </div>
        ))}
      </div>
    </div>

    {/* Top Products */}
    <div className="dash-card p-5">
      <h3 className="text-white font-semibold text-sm mb-4">Top 5 Products</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={topProducts} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid stroke="hsl(216 44% 24% / 0.5)" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke="#64748b" tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} width={120} />
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(219 38% 18%)", border: "1px solid hsl(216 44% 24%)", borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: "white" }}
            />
            <Bar dataKey="sales" radius={[0, 4, 4, 0]}>
              {topProducts.map((_, i) => (
                <Cell key={i} fill={`hsl(210 ${55 - i * 5}% ${45 + i * 5}%)`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default ChartsSection;
