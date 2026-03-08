export const revenueOverTime = [
  { date: "Mon", branch1: 245000, branch2: 185000, branch3: 142000 },
  { date: "Tue", branch1: 312000, branch2: 210000, branch3: 168000 },
  { date: "Wed", branch1: 280000, branch2: 195000, branch3: 155000 },
  { date: "Thu", branch1: 350000, branch2: 240000, branch3: 190000 },
  { date: "Fri", branch1: 410000, branch2: 285000, branch3: 220000 },
  { date: "Sat", branch1: 520000, branch2: 380000, branch3: 290000 },
  { date: "Sun", branch1: 380000, branch2: 260000, branch3: 195000 },
];

export const paymentMethodData = [
  { name: "Cash", value: 42, color: "hsl(210, 55%, 45%)" },
  { name: "Card", value: 28, color: "hsl(270, 50%, 55%)" },
  { name: "Mobile", value: 18, color: "hsl(142, 50%, 40%)" },
  { name: "Bank", value: 8, color: "hsl(30, 80%, 55%)" },
  { name: "Split", value: 4, color: "hsl(50, 80%, 55%)" },
];

export const topProducts = [
  { name: "ISO 100 Whey", units: 284, revenue: 2840000 },
  { name: "Gold Standard Whey", units: 256, revenue: 2304000 },
  { name: "Creatine Mono", units: 198, revenue: 990000 },
  { name: "C4 Pre-Workout", units: 167, revenue: 1336000 },
  { name: "Nitro-Tech Gold", units: 145, revenue: 1595000 },
  { name: "Opti-Men Multi", units: 132, revenue: 660000 },
  { name: "Hydroxycut Elite", units: 98, revenue: 784000 },
  { name: "BCAA Energy", units: 87, revenue: 435000 },
  { name: "Fish Oil 1000mg", units: 76, revenue: 228000 },
  { name: "Shaker Bottle", units: 65, revenue: 130000 },
];

export const hourlyHeatmap = Array.from({ length: 24 }, (_, hour) => ({
  hour,
  branch1: Math.floor(Math.random() * 100),
  branch2: Math.floor(Math.random() * 80),
  branch3: Math.floor(Math.random() * 60),
}));

export const productPerformance = [
  { name: "ISO 100 Whey Protein", category: "Protein", units: 284, revenue: 2840000, margin: 32, trend: 12, b1: 120, b2: 95, b3: 69 },
  { name: "Gold Standard 100% Whey", category: "Protein", units: 256, revenue: 2304000, margin: 28, trend: 8, b1: 110, b2: 85, b3: 61 },
  { name: "Creatine Monohydrate", category: "Creatine", units: 198, revenue: 990000, margin: 45, trend: 15, b1: 80, b2: 68, b3: 50 },
  { name: "C4 Original Pre-Workout", category: "Pre-Workout", units: 167, revenue: 1336000, margin: 35, trend: -3, b1: 72, b2: 55, b3: 40 },
  { name: "Nitro-Tech Whey Gold", category: "Protein", units: 145, revenue: 1595000, margin: 30, trend: 5, b1: 60, b2: 50, b3: 35 },
  { name: "Opti-Men Multivitamin", category: "Vitamins", units: 132, revenue: 660000, margin: 42, trend: -1, b1: 55, b2: 45, b3: 32 },
];

export const branchComparison = [
  { branch: "Branch 01 · Colombo", color: "#E53935", revenue: 2497000, invoices: 342, avgOrder: 7300, topProduct: "ISO 100 Whey", growth: 12.5 },
  { branch: "Branch 02 · Kandy", color: "#1E88E5", revenue: 1755000, invoices: 256, avgOrder: 6855, topProduct: "Gold Standard", growth: 8.2 },
  { branch: "Branch 03 · Galle", color: "#43A047", revenue: 1360000, invoices: 198, avgOrder: 6868, topProduct: "Creatine Mono", growth: 15.1 },
];

export const cashierPerformance = [
  { name: "Kasun Perera", branch: "Branch 01", color: "#E53935", sales: 845000, invoices: 112, avg: 7545, rating: 4.8 },
  { name: "Nimali Silva", branch: "Branch 01", color: "#E53935", sales: 720000, invoices: 98, avg: 7347, rating: 4.5 },
  { name: "Ruwan Fernando", branch: "Branch 02", color: "#1E88E5", sales: 680000, invoices: 95, avg: 7158, rating: 4.6 },
  { name: "Chamari Dias", branch: "Branch 02", color: "#1E88E5", sales: 610000, invoices: 88, avg: 6932, rating: 4.3 },
  { name: "Amal Jayawardena", branch: "Branch 03", color: "#43A047", sales: 540000, invoices: 82, avg: 6585, rating: 4.4 },
  { name: "Dilini Rathnayake", branch: "Branch 03", color: "#43A047", sales: 490000, invoices: 78, avg: 6282, rating: 4.1 },
];

export const lowStockReport = [
  { name: "Opti-Men Multivitamin", variants: "90 tabs, 150 tabs", branch: "Branch 01", color: "#E53935", qty: 2, reorder: 10, suggested: 20 },
  { name: "Hydroxycut Elite", variants: "100 caps", branch: "Branch 03", color: "#43A047", qty: 1, reorder: 8, suggested: 15 },
  { name: "C4 Pre-Workout", variants: "Blue Razz 30srv", branch: "Branch 03", color: "#43A047", qty: 1, reorder: 5, suggested: 10 },
  { name: "N.O.-Xplode", variants: "All variants", branch: "Branch 01", color: "#E53935", qty: 0, reorder: 10, suggested: 25 },
  { name: "N.O.-Xplode", variants: "Watermelon 30srv", branch: "Branch 03", color: "#43A047", qty: 0, reorder: 5, suggested: 15 },
];
