export interface SalaryEmployee {
  id: string;
  name: string;
  initials: string;
  role: "Admin" | "Manager" | "Cashier" | "Accountant";
  branch: string;
  branchColor: string;
  baseSalary: number;
  commissionPercent: number;
  commissionEarned: number;
  bonusThisMonth: number;
  deductions: number;
  totalPayable: number;
  paymentStatus: "Paid" | "Pending" | "Processing";
  email: string;
}

export interface BonusRecord {
  id: string;
  employeeId: string;
  date: string;
  type: "Performance" | "Festival" | "Target Achieved" | "Custom";
  amount: number;
  reason: string;
  addedBy: string;
  status: "Applied" | "Pending";
}

export interface SalaryChange {
  id: string;
  employeeId: string;
  date: string;
  fromAmount: number;
  toAmount: number;
  changedBy: string;
  reason: string;
}

export interface DeductionRecord {
  id: string;
  employeeId: string;
  date: string;
  type: "Advance Recovery" | "Loan" | "Absence" | "Damage" | "Custom";
  amount: number;
  reason: string;
  recurring: boolean;
}

export interface PaymentRecord {
  id: string;
  employeeId: string;
  month: string;
  amount: number;
  method: "Bank Transfer" | "Cash" | "Cheque";
  reference: string;
  date: string;
}

export const SALARY_EMPLOYEES: SalaryEmployee[] = [
  {
    id: "se1", name: "Sahan Abeysekara", initials: "SA", role: "Admin", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 120000, commissionPercent: 0, commissionEarned: 0, bonusThisMonth: 15000, deductions: 0,
    totalPayable: 135000, paymentStatus: "Paid", email: "sahan@possystem.lk"
  },
  {
    id: "se2", name: "Nuwan Silva", initials: "NS", role: "Manager", branch: "Kandy", branchColor: "#3B82F6",
    baseSalary: 85000, commissionPercent: 1.5, commissionEarned: 18750, bonusThisMonth: 5000, deductions: 10000,
    totalPayable: 98750, paymentStatus: "Paid", email: "nuwan@possystem.lk"
  },
  {
    id: "se3", name: "Nimal Perera", initials: "NP", role: "Cashier", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 45000, commissionPercent: 2.5, commissionEarned: 12400, bonusThisMonth: 0, deductions: 5000,
    totalPayable: 52400, paymentStatus: "Pending", email: "nimal@possystem.lk"
  },
  {
    id: "se4", name: "Kamal Fernando", initials: "KF", role: "Cashier", branch: "Kandy", branchColor: "#3B82F6",
    baseSalary: 45000, commissionPercent: 2.5, commissionEarned: 9800, bonusThisMonth: 2000, deductions: 0,
    totalPayable: 56800, paymentStatus: "Pending", email: "kamal@possystem.lk"
  },
  {
    id: "se5", name: "Ruwan Jayasinghe", initials: "RJ", role: "Manager", branch: "Galle", branchColor: "#22C55E",
    baseSalary: 85000, commissionPercent: 1.5, commissionEarned: 14200, bonusThisMonth: 0, deductions: 15000,
    totalPayable: 84200, paymentStatus: "Processing", email: "ruwan@possystem.lk"
  },
  {
    id: "se6", name: "Lasith Bandara", initials: "LB", role: "Cashier", branch: "Galle", branchColor: "#22C55E",
    baseSalary: 45000, commissionPercent: 2.5, commissionEarned: 8500, bonusThisMonth: 0, deductions: 3000,
    totalPayable: 50500, paymentStatus: "Pending", email: "lasith@possystem.lk"
  },
  {
    id: "se7", name: "Ashan Perera", initials: "AP", role: "Accountant", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 75000, commissionPercent: 0, commissionEarned: 0, bonusThisMonth: 0, deductions: 0,
    totalPayable: 75000, paymentStatus: "Paid", email: "ashan@possystem.lk"
  },
  {
    id: "se8", name: "Priya Wickramasinghe", initials: "PW", role: "Cashier", branch: "Colombo", branchColor: "#EF4444",
    baseSalary: 45000, commissionPercent: 2.5, commissionEarned: 7600, bonusThisMonth: 3000, deductions: 8000,
    totalPayable: 47600, paymentStatus: "Pending", email: "priya@possystem.lk"
  },
];

export const BONUS_HISTORY: BonusRecord[] = [
  { id: "b1", employeeId: "se1", date: "2025-06-15", type: "Performance", amount: 15000, reason: "Outstanding Q2 leadership", addedBy: "System", status: "Applied" },
  { id: "b2", employeeId: "se2", date: "2025-06-10", type: "Target Achieved", amount: 5000, reason: "Exceeded monthly target by 120%", addedBy: "Sahan Abeysekara", status: "Applied" },
  { id: "b3", employeeId: "se4", date: "2025-06-08", type: "Festival", amount: 2000, reason: "Poson festival bonus", addedBy: "Sahan Abeysekara", status: "Applied" },
  { id: "b4", employeeId: "se8", date: "2025-06-12", type: "Performance", amount: 3000, reason: "Best customer feedback score", addedBy: "Sahan Abeysekara", status: "Applied" },
  { id: "b5", employeeId: "se2", date: "2025-05-10", type: "Performance", amount: 7500, reason: "May performance bonus", addedBy: "Sahan Abeysekara", status: "Applied" },
  { id: "b6", employeeId: "se3", date: "2025-04-15", type: "Target Achieved", amount: 4000, reason: "Hit 500 invoice target", addedBy: "Sahan Abeysekara", status: "Applied" },
];

export const SALARY_CHANGES: SalaryChange[] = [
  { id: "sc1", employeeId: "se2", date: "2025-04-01", fromAmount: 75000, toAmount: 85000, changedBy: "Sahan Abeysekara", reason: "Annual increment" },
  { id: "sc2", employeeId: "se3", date: "2025-03-01", fromAmount: 40000, toAmount: 45000, changedBy: "Sahan Abeysekara", reason: "Performance review" },
  { id: "sc3", employeeId: "se5", date: "2025-01-01", fromAmount: 75000, toAmount: 85000, changedBy: "Sahan Abeysekara", reason: "Promotion to senior manager" },
  { id: "sc4", employeeId: "se6", date: "2025-02-01", fromAmount: 42000, toAmount: 45000, changedBy: "Sahan Abeysekara", reason: "6-month review increment" },
];

export const DEDUCTION_RECORDS: DeductionRecord[] = [
  { id: "d1", employeeId: "se2", date: "2025-06-01", type: "Advance Recovery", amount: 10000, reason: "Medical advance repayment 2/3", recurring: true },
  { id: "d2", employeeId: "se3", date: "2025-06-01", type: "Advance Recovery", amount: 5000, reason: "Personal advance repayment 3/3", recurring: true },
  { id: "d3", employeeId: "se5", date: "2025-06-01", type: "Loan", amount: 15000, reason: "Home repair loan 3/4", recurring: true },
  { id: "d4", employeeId: "se6", date: "2025-06-01", type: "Absence", amount: 3000, reason: "2 days unauthorized absence", recurring: false },
  { id: "d5", employeeId: "se8", date: "2025-06-01", type: "Damage", amount: 8000, reason: "POS terminal damage recovery", recurring: false },
];

export const MONTHLY_NET_PAY: Record<string, number[]> = {
  se1: [130000, 130000, 135000, 135000, 135000, 135000],
  se2: [82000, 85000, 88000, 92000, 95350, 98750],
  se3: [42000, 44000, 45000, 48000, 48800, 52400],
  se4: [43000, 44500, 46000, 48000, 51400, 56800],
  se5: [78000, 80000, 82000, 84000, 84200, 84200],
  se6: [40000, 41000, 42000, 43000, 43300, 50500],
  se7: [75000, 75000, 75000, 75000, 75000, 75000],
  se8: [38000, 40000, 42000, 44000, 45000, 47600],
};
