export interface CustomerData {
  id: string;
  name: string;
  phone: string;
  email: string;
  tier: "Retail" | "Wholesale";
  totalPurchases: number;
  visitCount: number;
  loyaltyPoints: number;
  creditBalance: number;
  creditLimit: number;
  creditEnabled: boolean;
  lastPurchase: string;
  preferredBranch: string;
  branchColor: string;
  memberSince: string;
  active: boolean;
  notes: string;
  loyaltyEnrolled: boolean;
  preferredProducts: string[];
}

export interface CustomerInvoice {
  id: string;
  invoiceNo: string;
  date: string;
  branch: string;
  branchColor: string;
  items: number;
  amount: number;
  paymentMethod: string;
  status: "Paid" | "Partial" | "Credit";
}

export interface LoyaltyEntry {
  id: string;
  date: string;
  action: string;
  points: number;
  balance: number;
}

export interface CreditTransaction {
  id: string;
  date: string;
  invoice: string;
  amount: number;
  type: "credit_used" | "payment_made";
}

export const customersData: CustomerData[] = [
  { id: "c1", name: "Kamal Senanayake", phone: "+94 77-123-4567", email: "kamal@email.com", tier: "Retail", totalPurchases: 245000, visitCount: 42, loyaltyPoints: 1250, creditBalance: 0, creditLimit: 0, creditEnabled: false, lastPurchase: "2026-03-07", preferredBranch: "Branch 01", branchColor: "#E53935", memberSince: "2024-06-15", active: true, notes: "Regular customer, prefers whey protein", loyaltyEnrolled: true, preferredProducts: ["Gold Standard Whey", "Creatine Monohydrate", "BCAA Powder"] },
  { id: "c2", name: "Dinesh Rajapaksa", phone: "+94 71-987-6543", email: "dinesh@gymworld.lk", tier: "Wholesale", totalPurchases: 1850000, visitCount: 28, loyaltyPoints: 8500, creditBalance: 45000, creditLimit: 200000, creditEnabled: true, lastPurchase: "2026-03-08", preferredBranch: "Branch 02", branchColor: "#1E88E5", memberSince: "2023-11-20", active: true, notes: "Gym owner, bulk orders monthly", loyaltyEnrolled: true, preferredProducts: ["ISO 100 Whey", "C4 Pre-Workout", "Mass Gainer"] },
  { id: "c3", name: "Sunil Wickrama", phone: "+94 76-555-1234", email: "sunil.w@gmail.com", tier: "Retail", totalPurchases: 78500, visitCount: 12, loyaltyPoints: 420, creditBalance: 0, creditLimit: 0, creditEnabled: false, lastPurchase: "2026-03-01", preferredBranch: "Branch 01", branchColor: "#E53935", memberSince: "2025-03-10", active: true, notes: "", loyaltyEnrolled: true, preferredProducts: ["Omega-3 Fish Oil", "Multivitamin Daily"] },
  { id: "c4", name: "Asanka Thilakara", phone: "+94 78-333-4444", email: "asanka@supplements.lk", tier: "Wholesale", totalPurchases: 3200000, visitCount: 65, loyaltyPoints: 15200, creditBalance: 120000, creditLimit: 500000, creditEnabled: true, lastPurchase: "2026-03-06", preferredBranch: "Branch 03", branchColor: "#43A047", memberSince: "2023-05-01", active: true, notes: "Largest wholesale customer, operates 3 retail stores", loyaltyEnrolled: true, preferredProducts: ["ISO 100 Whey", "Nitro-Tech", "Gold Standard Whey"] },
  { id: "c5", name: "Ruwan Kumara", phone: "+94 70-888-9999", email: "ruwan.k@yahoo.com", tier: "Retail", totalPurchases: 156000, visitCount: 24, loyaltyPoints: 780, creditBalance: 0, creditLimit: 0, creditEnabled: false, lastPurchase: "2026-02-28", preferredBranch: "Branch 02", branchColor: "#1E88E5", memberSince: "2024-09-18", active: true, notes: "Fitness enthusiast, trains at Fitness First", loyaltyEnrolled: true, preferredProducts: ["C4 Pre-Workout", "Creatine Monohydrate"] },
  { id: "c6", name: "Priyanka Fernando", phone: "+94 77-456-7890", email: "priyanka.f@gmail.com", tier: "Retail", totalPurchases: 42000, visitCount: 8, loyaltyPoints: 210, creditBalance: 0, creditLimit: 0, creditEnabled: false, lastPurchase: "2026-02-20", preferredBranch: "Branch 01", branchColor: "#E53935", memberSince: "2025-08-05", active: true, notes: "", loyaltyEnrolled: false, preferredProducts: ["Multivitamin Daily", "Omega-3 Fish Oil"] },
  { id: "c7", name: "Nimal Perera", phone: "+94 71-222-3333", email: "nimal.p@hotmail.com", tier: "Retail", totalPurchases: 18500, visitCount: 3, loyaltyPoints: 0, creditBalance: 0, creditLimit: 0, creditEnabled: false, lastPurchase: "2026-01-15", preferredBranch: "Branch 03", branchColor: "#43A047", memberSince: "2025-12-20", active: false, notes: "New customer, bought once", loyaltyEnrolled: false, preferredProducts: ["Shaker Bottle"] },
  { id: "c8", name: "Gym Nation Lanka", phone: "+94 11-234-5678", email: "orders@gymnation.lk", tier: "Wholesale", totalPurchases: 5600000, visitCount: 85, loyaltyPoints: 28000, creditBalance: 0, creditLimit: 1000000, creditEnabled: true, lastPurchase: "2026-03-08", preferredBranch: "Branch 01", branchColor: "#E53935", memberSince: "2022-01-10", active: true, notes: "Chain of gyms, 5 locations island-wide", loyaltyEnrolled: true, preferredProducts: ["Gold Standard Whey", "ISO 100 Whey", "C4 Pre-Workout"] },
];

export const getCustomerInvoices = (customerId: string): CustomerInvoice[] => [
  { id: "inv1", invoiceNo: "INV-2026-1852", date: "2026-03-08", branch: "Branch 01", branchColor: "#E53935", items: 4, amount: 48500, paymentMethod: "card", status: "Paid" },
  { id: "inv2", invoiceNo: "INV-2026-1801", date: "2026-03-05", branch: "Branch 01", branchColor: "#E53935", items: 2, amount: 24900, paymentMethod: "cash", status: "Paid" },
  { id: "inv3", invoiceNo: "INV-2026-1756", date: "2026-03-01", branch: "Branch 02", branchColor: "#1E88E5", items: 6, amount: 85200, paymentMethod: "bank", status: "Credit" },
  { id: "inv4", invoiceNo: "INV-2026-1690", date: "2026-02-25", branch: "Branch 01", branchColor: "#E53935", items: 1, amount: 18500, paymentMethod: "mobile", status: "Paid" },
  { id: "inv5", invoiceNo: "INV-2026-1620", date: "2026-02-18", branch: "Branch 03", branchColor: "#43A047", items: 3, amount: 32800, paymentMethod: "cash", status: "Paid" },
];

export const getLoyaltyHistory = (customerId: string): LoyaltyEntry[] => [
  { id: "l1", date: "2026-03-08", action: "Purchase — INV-2026-1852", points: 485, balance: 1250 },
  { id: "l2", date: "2026-03-05", action: "Purchase — INV-2026-1801", points: 249, balance: 765 },
  { id: "l3", date: "2026-03-01", action: "Points Redeemed", points: -500, balance: 516 },
  { id: "l4", date: "2026-02-25", action: "Purchase — INV-2026-1690", points: 185, balance: 1016 },
  { id: "l5", date: "2026-02-18", action: "Purchase — INV-2026-1620", points: 328, balance: 831 },
  { id: "l6", date: "2026-02-10", action: "Birthday Bonus", points: 100, balance: 503 },
];

export const getCreditTransactions = (customerId: string): CreditTransaction[] => [
  { id: "ct1", date: "2026-03-08", invoice: "INV-2026-1852", amount: 45000, type: "credit_used" },
  { id: "ct2", date: "2026-03-05", invoice: "—", amount: 30000, type: "payment_made" },
  { id: "ct3", date: "2026-02-28", invoice: "INV-2026-1780", amount: 65000, type: "credit_used" },
  { id: "ct4", date: "2026-02-20", invoice: "—", amount: 50000, type: "payment_made" },
];
