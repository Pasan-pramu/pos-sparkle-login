export interface ManagerCashier {
  id: string;
  name: string;
  initials: string;
  active: boolean;
  currentInvoice: string | null;
  salesToday: number;
  invoicesToday: number;
  lastActivity: string;
}

export interface DiscountApproval {
  id: string;
  cashierName: string;
  customerName: string;
  orderTotal: number;
  discountPercent: number;
  discountAmount: number;
  reason: string;
  waitingMinutes: number;
}

export interface BranchStockAlert {
  id: string;
  productName: string;
  currentQty: number;
  reorderLevel: number;
  shortage: number;
}

export interface ManagerInvoice {
  id: string;
  invoiceNo: string;
  cashier: string;
  customer: string;
  amount: number;
  paymentMethod: "cash" | "card" | "mobile" | "split";
  status: "Completed" | "Refunded" | "Pending";
  time: string;
}

export const branchInfo = {
  id: "branch-02",
  name: "Branch 02",
  location: "Kandy",
  color: "hsl(217, 91%, 60%)", // blue-500
  colorClass: "bg-blue-500",
  textClass: "text-blue-400",
  bgClass: "bg-blue-500/15",
  managerName: "Nuwan Silva",
  managerInitials: "NS",
};

export const managerCashiers: ManagerCashier[] = [
  { id: "c1", name: "Kasun Perera", initials: "KP", active: true, currentInvoice: "INV-2026-1847", salesToday: 142500, invoicesToday: 18, lastActivity: "Just now" },
  { id: "c2", name: "Dilshan Fernando", initials: "DF", active: true, currentInvoice: "INV-2026-1848", salesToday: 98700, invoicesToday: 12, lastActivity: "1 min ago" },
  { id: "c3", name: "Amali Jayasuriya", initials: "AJ", active: true, currentInvoice: null, salesToday: 67300, invoicesToday: 8, lastActivity: "5 min ago" },
];

export const discountApprovals: DiscountApproval[] = [
  { id: "d1", cashierName: "Kasun Perera", customerName: "Sunil Rathnayake", orderTotal: 18500, discountPercent: 15, discountAmount: 2775, reason: "Loyal customer — 6th purchase this month", waitingMinutes: 3 },
  { id: "d2", cashierName: "Dilshan Fernando", customerName: "Priya Mendis", orderTotal: 42000, discountPercent: 10, discountAmount: 4200, reason: "Bulk order — 5+ items", waitingMinutes: 8 },
];

export const branchStockAlerts: BranchStockAlert[] = [
  { id: "sa1", productName: "ISO 100 Whey Protein (Choc 1kg)", currentQty: 3, reorderLevel: 8, shortage: 5 },
  { id: "sa2", productName: "C4 Original Pre-Workout (Watermelon)", currentQty: 2, reorderLevel: 5, shortage: 3 },
  { id: "sa3", productName: "Opti-Men Multivitamin (90 tabs)", currentQty: 1, reorderLevel: 5, shortage: 4 },
  { id: "sa4", productName: "N.O.-Xplode Pre-Workout (Fruit Punch)", currentQty: 1, reorderLevel: 5, shortage: 4 },
  { id: "sa5", productName: "Hydroxycut Hardcore Elite (50 caps)", currentQty: 0, reorderLevel: 3, shortage: 3 },
];

export const managerInvoices: ManagerInvoice[] = [
  { id: "i1", invoiceNo: "INV-2026-1847", cashier: "Kasun Perera", customer: "Walk-in", amount: 8500, paymentMethod: "cash", status: "Completed", time: "10:42 AM" },
  { id: "i2", invoiceNo: "INV-2026-1846", cashier: "Dilshan Fernando", customer: "Sunil R.", amount: 15200, paymentMethod: "card", status: "Completed", time: "10:35 AM" },
  { id: "i3", invoiceNo: "INV-2026-1845", cashier: "Amali Jayasuriya", customer: "Priya M.", amount: 42000, paymentMethod: "split", status: "Pending", time: "10:28 AM" },
  { id: "i4", invoiceNo: "INV-2026-1844", cashier: "Kasun Perera", customer: "Walk-in", amount: 3200, paymentMethod: "mobile", status: "Completed", time: "10:15 AM" },
  { id: "i5", invoiceNo: "INV-2026-1843", cashier: "Dilshan Fernando", customer: "Kamal W.", amount: 27800, paymentMethod: "card", status: "Completed", time: "10:02 AM" },
  { id: "i6", invoiceNo: "INV-2026-1842", cashier: "Amali Jayasuriya", customer: "Walk-in", amount: 5600, paymentMethod: "cash", status: "Completed", time: "9:48 AM" },
  { id: "i7", invoiceNo: "INV-2026-1841", cashier: "Kasun Perera", customer: "Dinesh J.", amount: 18900, paymentMethod: "card", status: "Refunded", time: "9:30 AM" },
  { id: "i8", invoiceNo: "INV-2026-1840", cashier: "Dilshan Fernando", customer: "Walk-in", amount: 6400, paymentMethod: "cash", status: "Completed", time: "9:15 AM" },
  { id: "i9", invoiceNo: "INV-2026-1839", cashier: "Amali Jayasuriya", customer: "Nimal B.", amount: 33500, paymentMethod: "card", status: "Completed", time: "9:01 AM" },
  { id: "i10", invoiceNo: "INV-2026-1838", cashier: "Kasun Perera", customer: "Walk-in", amount: 4200, paymentMethod: "cash", status: "Completed", time: "8:45 AM" },
];

export const hourlySalesData = [
  { hour: "8AM", sales: 4200 },
  { hour: "9AM", sales: 58800 },
  { hour: "10AM", sales: 89100 },
  { hour: "11AM", sales: 45000 },
  { hour: "12PM", sales: 72000 },
  { hour: "1PM", sales: 38000 },
  { hour: "2PM", sales: 25000 },
  { hour: "3PM", sales: 31000 },
  { hour: "4PM", sales: 0 },
  { hour: "5PM", sales: 0 },
  { hour: "6PM", sales: 0 },
  { hour: "7PM", sales: 0 },
];
