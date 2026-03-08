export interface PayrollEmployee {
  id: string;
  name: string;
  initials: string;
  role: "Admin" | "Manager" | "Cashier" | "Accountant";
  branch: string;
  branchColor: string;
  baseSalary: number;
  daysPresent: number;
  workingDays: number;
  attendanceDeduction: number;
  commission: number;
  bonus: number;
  deductions: number;
  grossPay: number;
  netPay: number;
  status: "Paid" | "Pending" | "Processing";
  commissionBreakdown: CommissionInvoice[];
}

export interface CommissionInvoice {
  invoiceNo: string;
  date: string;
  customer: string;
  amount: number;
  commissionRate: number;
  commissionEarned: number;
}

export interface Advance {
  id: string;
  employeeName: string;
  date: string;
  amount: number;
  reason: string;
  repaymentPlan: string;
  deductedSoFar: number;
  remaining: number;
  status: "Active" | "Completed" | "Paused";
}

export interface CommissionSetting {
  role: string;
  rate: number;
  description: string;
}

export const COMMISSION_SETTINGS: CommissionSetting[] = [
  { role: "Cashier", rate: 2.5, description: "% of sales they generate" },
  { role: "Manager", rate: 1.5, description: "% of branch total sales" },
];

export const PAYROLL_EMPLOYEES: PayrollEmployee[] = [
  {
    id: "pe1", name: "Sahan Abeysekara", initials: "SA", role: "Admin", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 120000, daysPresent: 25, workingDays: 25, attendanceDeduction: 0,
    commission: 0, bonus: 15000, deductions: 0, grossPay: 135000, netPay: 135000, status: "Paid",
    commissionBreakdown: [],
  },
  {
    id: "pe2", name: "Nuwan Silva", initials: "NS", role: "Manager", branch: "Kandy", branchColor: "#3B82F6",
    baseSalary: 85000, daysPresent: 24, workingDays: 25, attendanceDeduction: 3400,
    commission: 18750, bonus: 5000, deductions: 10000, grossPay: 108750, netPay: 95350, status: "Paid",
    commissionBreakdown: [
      { invoiceNo: "INV-4501", date: "2025-05-03", customer: "Kamal S.", amount: 245000, commissionRate: 1.5, commissionEarned: 3675 },
      { invoiceNo: "INV-4512", date: "2025-05-07", customer: "Dinesh R.", amount: 182000, commissionRate: 1.5, commissionEarned: 2730 },
      { invoiceNo: "INV-4528", date: "2025-05-12", customer: "Various", amount: 410000, commissionRate: 1.5, commissionEarned: 6150 },
      { invoiceNo: "INV-4545", date: "2025-05-18", customer: "Various", amount: 413000, commissionRate: 1.5, commissionEarned: 6195 },
    ],
  },
  {
    id: "pe3", name: "Nimal Perera", initials: "NP", role: "Cashier", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 45000, daysPresent: 23, workingDays: 25, attendanceDeduction: 3600,
    commission: 12400, bonus: 0, deductions: 5000, grossPay: 57400, netPay: 48800, status: "Paid",
    commissionBreakdown: [
      { invoiceNo: "INV-4502", date: "2025-05-03", customer: "Walk-in", amount: 18500, commissionRate: 2.5, commissionEarned: 463 },
      { invoiceNo: "INV-4508", date: "2025-05-05", customer: "Sunil W.", amount: 42000, commissionRate: 2.5, commissionEarned: 1050 },
      { invoiceNo: "INV-4515", date: "2025-05-08", customer: "Various", amount: 186000, commissionRate: 2.5, commissionEarned: 4650 },
      { invoiceNo: "INV-4530", date: "2025-05-14", customer: "Various", amount: 249480, commissionRate: 2.5, commissionEarned: 6237 },
    ],
  },
  {
    id: "pe4", name: "Kamal Fernando", initials: "KF", role: "Cashier", branch: "Kandy", branchColor: "#3B82F6",
    baseSalary: 45000, daysPresent: 22, workingDays: 25, attendanceDeduction: 5400,
    commission: 9800, bonus: 2000, deductions: 0, grossPay: 56800, netPay: 51400, status: "Pending",
    commissionBreakdown: [
      { invoiceNo: "INV-4505", date: "2025-05-04", customer: "Asanka T.", amount: 156000, commissionRate: 2.5, commissionEarned: 3900 },
      { invoiceNo: "INV-4522", date: "2025-05-10", customer: "Various", amount: 236000, commissionRate: 2.5, commissionEarned: 5900 },
    ],
  },
  {
    id: "pe5", name: "Ruwan Jayasinghe", initials: "RJ", role: "Manager", branch: "Galle", branchColor: "#22C55E",
    baseSalary: 85000, daysPresent: 25, workingDays: 25, attendanceDeduction: 0,
    commission: 14200, bonus: 0, deductions: 15000, grossPay: 99200, netPay: 84200, status: "Pending",
    commissionBreakdown: [
      { invoiceNo: "INV-4510", date: "2025-05-06", customer: "Various", amount: 520000, commissionRate: 1.5, commissionEarned: 7800 },
      { invoiceNo: "INV-4540", date: "2025-05-16", customer: "Various", amount: 426667, commissionRate: 1.5, commissionEarned: 6400 },
    ],
  },
  {
    id: "pe6", name: "Lasith Bandara", initials: "LB", role: "Cashier", branch: "Galle", branchColor: "#22C55E",
    baseSalary: 45000, daysPresent: 21, workingDays: 25, attendanceDeduction: 7200,
    commission: 8500, bonus: 0, deductions: 3000, grossPay: 53500, netPay: 43300, status: "Processing",
    commissionBreakdown: [
      { invoiceNo: "INV-4511", date: "2025-05-06", customer: "Walk-in", amount: 24500, commissionRate: 2.5, commissionEarned: 613 },
      { invoiceNo: "INV-4535", date: "2025-05-15", customer: "Various", amount: 315480, commissionRate: 2.5, commissionEarned: 7887 },
    ],
  },
  {
    id: "pe7", name: "Ashan Perera", initials: "AP", role: "Accountant", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 75000, daysPresent: 25, workingDays: 25, attendanceDeduction: 0,
    commission: 0, bonus: 0, deductions: 0, grossPay: 75000, netPay: 75000, status: "Paid",
    commissionBreakdown: [],
  },
  {
    id: "pe8", name: "Tharindu De Silva", initials: "TD", role: "Cashier", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 45000, daysPresent: 20, workingDays: 25, attendanceDeduction: 9000,
    commission: 7600, bonus: 0, deductions: 8000, grossPay: 52600, netPay: 35600, status: "Pending",
    commissionBreakdown: [
      { invoiceNo: "INV-4518", date: "2025-05-09", customer: "Various", amount: 304000, commissionRate: 2.5, commissionEarned: 7600 },
    ],
  },
];

export const ADVANCES: Advance[] = [
  { id: "adv1", employeeName: "Nuwan Silva", date: "2025-04-15", amount: 30000, reason: "Medical emergency", repaymentPlan: "LKR 10,000/month", deductedSoFar: 10000, remaining: 20000, status: "Active" },
  { id: "adv2", employeeName: "Nimal Perera", date: "2025-03-20", amount: 15000, reason: "Personal", repaymentPlan: "LKR 5,000/month", deductedSoFar: 10000, remaining: 5000, status: "Active" },
  { id: "adv3", employeeName: "Ruwan Jayasinghe", date: "2025-02-10", amount: 50000, reason: "Home repair", repaymentPlan: "LKR 15,000/month", deductedSoFar: 45000, remaining: 5000, status: "Active" },
  { id: "adv4", employeeName: "Lasith Bandara", date: "2025-01-05", amount: 10000, reason: "Festival advance", repaymentPlan: "LKR 5,000/month", deductedSoFar: 10000, remaining: 0, status: "Completed" },
  { id: "adv5", employeeName: "Tharindu De Silva", date: "2025-05-01", amount: 20000, reason: "Bike repair", repaymentPlan: "LKR 8,000/month", deductedSoFar: 8000, remaining: 12000, status: "Active" },
];
