// Accountant Dashboard data layer

export interface DailyRevenue {
  date: string;
  branch: string;
  branchColor: string;
  grossSales: number;
  discounts: number;
  netSales: number;
  cash: number;
  card: number;
  mobile: number;
  bank: number;
  invoiceCount: number;
  avgOrder: number;
}

export interface PayrollEmployee {
  id: string;
  name: string;
  role: string;
  branch: string;
  branchColor: string;
  baseSalary: number;
  commission: number;
  total: number;
  status: "Paid" | "Pending";
}

export interface Expense {
  id: string;
  date: string;
  category: "Rent" | "Utilities" | "Salaries" | "Stock Purchase" | "Other";
  description: string;
  amount: number;
  branch: string;
  branchColor: string;
  addedBy: string;
  hasReceipt: boolean;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  branch: string;
  branchColor: string;
  details: string;
  type: "transaction" | "edit" | "override" | "system";
}

export const BRANCH_REVENUE_CHART = [
  { name: "Colombo", value: 1245000, color: "hsl(0, 72%, 51%)" },
  { name: "Kandy", value: 892000, color: "hsl(217, 91%, 60%)" },
  { name: "Galle", value: 634000, color: "hsl(142, 71%, 45%)" },
];

export const PAYMENT_METHOD_CHART = [
  { name: "Cash", value: 1120000, color: "hsl(142, 71%, 45%)" },
  { name: "Card", value: 845000, color: "hsl(217, 91%, 60%)" },
  { name: "Mobile", value: 412000, color: "hsl(38, 92%, 50%)" },
  { name: "Bank", value: 280000, color: "hsl(280, 67%, 55%)" },
  { name: "Split", value: 114000, color: "hsl(215, 20%, 65%)" },
];

export const DAILY_REVENUE: DailyRevenue[] = [
  { date: "2024-03-08", branch: "Colombo", branchColor: "#EF4444", grossSales: 187500, discounts: 4200, netSales: 183300, cash: 82400, card: 56200, mobile: 28700, bank: 16000, invoiceCount: 34, avgOrder: 5391 },
  { date: "2024-03-08", branch: "Kandy", branchColor: "#3B82F6", grossSales: 142300, discounts: 2800, netSales: 139500, cash: 65200, card: 42100, mobile: 18200, bank: 14000, invoiceCount: 27, avgOrder: 5167 },
  { date: "2024-03-08", branch: "Galle", branchColor: "#22C55E", grossSales: 98700, discounts: 1500, netSales: 97200, cash: 48300, card: 28900, mobile: 12000, bank: 8000, invoiceCount: 19, avgOrder: 5116 },
  { date: "2024-03-07", branch: "Colombo", branchColor: "#EF4444", grossSales: 195200, discounts: 5100, netSales: 190100, cash: 88400, card: 58200, mobile: 26500, bank: 17000, invoiceCount: 36, avgOrder: 5281 },
  { date: "2024-03-07", branch: "Kandy", branchColor: "#3B82F6", grossSales: 138900, discounts: 3200, netSales: 135700, cash: 62100, card: 40800, mobile: 19800, bank: 13000, invoiceCount: 25, avgOrder: 5428 },
  { date: "2024-03-07", branch: "Galle", branchColor: "#22C55E", grossSales: 105400, discounts: 2100, netSales: 103300, cash: 51200, card: 30100, mobile: 13000, bank: 9000, invoiceCount: 21, avgOrder: 4919 },
  { date: "2024-03-06", branch: "Colombo", branchColor: "#EF4444", grossSales: 172800, discounts: 3800, netSales: 169000, cash: 76400, card: 51200, mobile: 24400, bank: 17000, invoiceCount: 31, avgOrder: 5452 },
  { date: "2024-03-06", branch: "Kandy", branchColor: "#3B82F6", grossSales: 128500, discounts: 2600, netSales: 125900, cash: 58800, card: 38200, mobile: 16900, bank: 12000, invoiceCount: 23, avgOrder: 5474 },
  { date: "2024-03-06", branch: "Galle", branchColor: "#22C55E", grossSales: 91200, discounts: 1200, netSales: 90000, cash: 44100, card: 26200, mobile: 11700, bank: 8000, invoiceCount: 17, avgOrder: 5294 },
];

export const PAYROLL_DATA: PayrollEmployee[] = [
  { id: "e1", name: "Sahan Admin", role: "Admin", branch: "Colombo", branchColor: "#EF4444", baseSalary: 120000, commission: 0, total: 120000, status: "Paid" },
  { id: "e2", name: "Nuwan Silva", role: "Manager", branch: "Kandy", branchColor: "#3B82F6", baseSalary: 85000, commission: 12400, total: 97400, status: "Paid" },
  { id: "e3", name: "Nimal Perera", role: "Cashier", branch: "Colombo", branchColor: "#EF4444", baseSalary: 45000, commission: 8200, total: 53200, status: "Paid" },
  { id: "e4", name: "Kamal Fernando", role: "Cashier", branch: "Kandy", branchColor: "#3B82F6", baseSalary: 45000, commission: 6800, total: 51800, status: "Pending" },
  { id: "e5", name: "Ruwan Jayasinghe", role: "Manager", branch: "Galle", branchColor: "#22C55E", baseSalary: 85000, commission: 9200, total: 94200, status: "Pending" },
  { id: "e6", name: "Lasith Bandara", role: "Cashier", branch: "Galle", branchColor: "#22C55E", baseSalary: 45000, commission: 5400, total: 50400, status: "Paid" },
];

export const EXPENSES: Expense[] = [
  { id: "ex1", date: "2024-03-08", category: "Rent", description: "Monthly rent — Colombo branch", amount: 180000, branch: "Colombo", branchColor: "#EF4444", addedBy: "Sahan Admin", hasReceipt: true },
  { id: "ex2", date: "2024-03-07", category: "Utilities", description: "Electricity bill — March", amount: 24500, branch: "Kandy", branchColor: "#3B82F6", addedBy: "Nuwan Silva", hasReceipt: true },
  { id: "ex3", date: "2024-03-06", category: "Stock Purchase", description: "Whey Protein bulk order", amount: 485000, branch: "Colombo", branchColor: "#EF4444", addedBy: "Sahan Admin", hasReceipt: true },
  { id: "ex4", date: "2024-03-05", category: "Utilities", description: "Internet + Phone", amount: 12800, branch: "Galle", branchColor: "#22C55E", addedBy: "Ruwan J.", hasReceipt: false },
  { id: "ex5", date: "2024-03-04", category: "Other", description: "Office supplies", amount: 8500, branch: "Colombo", branchColor: "#EF4444", addedBy: "Sahan Admin", hasReceipt: true },
  { id: "ex6", date: "2024-03-03", category: "Salaries", description: "Part-time cashier — March advance", amount: 15000, branch: "Kandy", branchColor: "#3B82F6", addedBy: "Nuwan Silva", hasReceipt: false },
];

export const AUDIT_LOG: AuditEntry[] = [
  { id: "a1", timestamp: "2024-03-08 14:32", action: "Invoice Created", user: "Nimal P.", branch: "Colombo", branchColor: "#EF4444", details: "INV-2024-4521 — LKR 24,500", type: "transaction" },
  { id: "a2", timestamp: "2024-03-08 14:28", action: "Discount Override", user: "Nuwan S.", branch: "Kandy", branchColor: "#3B82F6", details: "15% discount approved on INV-2024-4520", type: "override" },
  { id: "a3", timestamp: "2024-03-08 13:55", action: "Price Edit", user: "Sahan A.", branch: "All", branchColor: "#9333EA", details: "Gold Standard Whey 2kg: ₹18,500 → ₹19,200", type: "edit" },
  { id: "a4", timestamp: "2024-03-08 13:42", action: "Invoice Voided", user: "Nimal P.", branch: "Colombo", branchColor: "#EF4444", details: "INV-2024-4519 voided — customer return", type: "transaction" },
  { id: "a5", timestamp: "2024-03-08 12:10", action: "Stock Transfer", user: "System", branch: "All", branchColor: "#9333EA", details: "50x Creatine Monohydrate: Warehouse → Kandy", type: "system" },
  { id: "a6", timestamp: "2024-03-08 11:05", action: "Shift Opened", user: "Kamal F.", branch: "Kandy", branchColor: "#3B82F6", details: "Opening float: LKR 10,000", type: "system" },
  { id: "a7", timestamp: "2024-03-08 09:15", action: "Invoice Created", user: "Lasith B.", branch: "Galle", branchColor: "#22C55E", details: "INV-2024-4518 — LKR 8,900", type: "transaction" },
  { id: "a8", timestamp: "2024-03-07 18:30", action: "Shift Closed", user: "Nimal P.", branch: "Colombo", branchColor: "#EF4444", details: "Cash balanced. Sales: LKR 195,200", type: "system" },
];
