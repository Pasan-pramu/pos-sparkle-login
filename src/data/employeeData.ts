export type EmployeeRole = "Admin" | "Manager" | "Cashier" | "Accountant";
export type EmployeeStatus = "Active" | "On Leave" | "Inactive";

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  nic: string;
  role: EmployeeRole;
  branch: number;
  joinDate: string;
  salary: number;
  commissionRate: number;
  status: EmployeeStatus;
  online: boolean;
  salesThisMonth: number;
  invoicesThisMonth: number;
  attendance: number;
  monthlySales: number[];
  recentActivity: { time: string; invoice: string; amount: number; branch: number }[];
  permissions: { label: string; allowed: boolean }[];
}

export const roleColors: Record<EmployeeRole, string> = {
  Admin: "hsl(271 82% 56%)",
  Manager: "hsl(210 55% 45%)",
  Cashier: "hsl(25 95% 53%)",
  Accountant: "hsl(172 66% 40%)",
};

export const roleBgClasses: Record<EmployeeRole, string> = {
  Admin: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Manager: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Cashier: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Accountant: "bg-teal-500/20 text-teal-400 border-teal-500/30",
};

export const roleBorderClasses: Record<EmployeeRole, string> = {
  Admin: "border-purple-500/40 hover:border-purple-500/70 hover:shadow-[0_0_20px_-5px_hsl(271_82%_56%/0.3)]",
  Manager: "border-blue-500/40 hover:border-blue-500/70 hover:shadow-[0_0_20px_-5px_hsl(210_55%_45%/0.3)]",
  Cashier: "border-orange-500/40 hover:border-orange-500/70 hover:shadow-[0_0_20px_-5px_hsl(25_95%_53%/0.3)]",
  Accountant: "border-teal-500/40 hover:border-teal-500/70 hover:shadow-[0_0_20px_-5px_hsl(172_66%_40%/0.3)]",
};

export const roleAvatarBg: Record<EmployeeRole, string> = {
  Admin: "bg-gradient-to-br from-purple-600 to-purple-800",
  Manager: "bg-gradient-to-br from-blue-600 to-blue-800",
  Cashier: "bg-gradient-to-br from-orange-500 to-orange-700",
  Accountant: "bg-gradient-to-br from-teal-500 to-teal-700",
};

export const branchColors = ["#E53935", "#1E88E5", "#43A047"];
export const branchNames = ["Colombo", "Kandy", "Galle"];
export const branchBadgeClasses = [
  "bg-red-500/20 text-red-400",
  "bg-blue-500/20 text-blue-400",
  "bg-green-500/20 text-green-400",
];

export const statusClasses: Record<EmployeeStatus, string> = {
  Active: "bg-green-500/20 text-green-400 shadow-[0_0_8px_hsl(142_71%_45%/0.3)]",
  "On Leave": "bg-yellow-500/20 text-yellow-400",
  Inactive: "bg-red-500/20 text-red-400",
};

const adminPerms = [
  { label: "View all branches", allowed: true },
  { label: "Edit invoices after 24hrs", allowed: true },
  { label: "Manage stock", allowed: true },
  { label: "Manage employees", allowed: true },
  { label: "Access reports", allowed: true },
  { label: "Change system settings", allowed: true },
];
const managerPerms = [
  { label: "View all branches", allowed: true },
  { label: "Edit invoices after 24hrs", allowed: true },
  { label: "Manage stock", allowed: true },
  { label: "Manage employees", allowed: false },
  { label: "Access reports", allowed: true },
  { label: "Change system settings", allowed: false },
];
const cashierPerms = [
  { label: "View all branches", allowed: false },
  { label: "Edit invoices after 24hrs", allowed: false },
  { label: "Manage stock", allowed: false },
  { label: "Manage employees", allowed: false },
  { label: "Access reports", allowed: false },
  { label: "Change system settings", allowed: false },
];
const accountantPerms = [
  { label: "View all branches", allowed: true },
  { label: "Edit invoices after 24hrs", allowed: false },
  { label: "Manage stock", allowed: false },
  { label: "Manage employees", allowed: false },
  { label: "Access reports", allowed: true },
  { label: "Change system settings", allowed: false },
];

export const employees: Employee[] = [
  {
    id: "EMP001", name: "Sahan Perera", email: "sahan@possystem.lk", phone: "+94 77 123 4567",
    nic: "200012345678", role: "Admin", branch: 1, joinDate: "2023-01-15", salary: 85000,
    commissionRate: 0, status: "Active", online: true, salesThisMonth: 520000,
    invoicesThisMonth: 87, attendance: 98,
    monthlySales: [380000, 420000, 460000, 510000, 480000, 520000],
    recentActivity: [
      { time: "10:32 AM", invoice: "INV-2841", amount: 12500, branch: 1 },
      { time: "09:15 AM", invoice: "INV-2840", amount: 8700, branch: 1 },
      { time: "Yesterday", invoice: "INV-2835", amount: 23400, branch: 2 },
    ],
    permissions: adminPerms,
  },
  {
    id: "EMP002", name: "Kasun Silva", email: "kasun@possystem.lk", phone: "+94 76 234 5678",
    nic: "199812345678", role: "Manager", branch: 1, joinDate: "2023-03-20", salary: 65000,
    commissionRate: 2.5, status: "Active", online: true, salesThisMonth: 345000,
    invoicesThisMonth: 62, attendance: 96,
    monthlySales: [280000, 310000, 290000, 330000, 360000, 345000],
    recentActivity: [
      { time: "11:05 AM", invoice: "INV-2842", amount: 15800, branch: 1 },
      { time: "10:20 AM", invoice: "INV-2839", amount: 6300, branch: 1 },
    ],
    permissions: managerPerms,
  },
  {
    id: "EMP003", name: "Nimali Fernando", email: "nimali@possystem.lk", phone: "+94 71 345 6789",
    nic: "199512345678", role: "Cashier", branch: 1, joinDate: "2023-06-10", salary: 45000,
    commissionRate: 1.5, status: "Active", online: true, salesThisMonth: 245000,
    invoicesThisMonth: 42, attendance: 94,
    monthlySales: [190000, 210000, 230000, 255000, 240000, 245000],
    recentActivity: [
      { time: "11:20 AM", invoice: "INV-2843", amount: 9200, branch: 1 },
    ],
    permissions: cashierPerms,
  },
  {
    id: "EMP004", name: "Dilshan Jayawardena", email: "dilshan@possystem.lk", phone: "+94 70 456 7890",
    nic: "199712345678", role: "Manager", branch: 2, joinDate: "2023-04-01", salary: 62000,
    commissionRate: 2.5, status: "Active", online: false, salesThisMonth: 298000,
    invoicesThisMonth: 51, attendance: 92,
    monthlySales: [250000, 270000, 260000, 285000, 290000, 298000],
    recentActivity: [
      { time: "09:45 AM", invoice: "INV-2838", amount: 18500, branch: 2 },
    ],
    permissions: managerPerms,
  },
  {
    id: "EMP005", name: "Amaya Wickramasinghe", email: "amaya@possystem.lk", phone: "+94 75 567 8901",
    nic: "200112345678", role: "Cashier", branch: 2, joinDate: "2023-08-15", salary: 42000,
    commissionRate: 1.5, status: "On Leave", online: false, salesThisMonth: 180000,
    invoicesThisMonth: 35, attendance: 88,
    monthlySales: [160000, 175000, 190000, 185000, 195000, 180000],
    recentActivity: [
      { time: "2 days ago", invoice: "INV-2820", amount: 7600, branch: 2 },
    ],
    permissions: cashierPerms,
  },
  {
    id: "EMP006", name: "Tharaka Dissanayake", email: "tharaka@possystem.lk", phone: "+94 78 678 9012",
    nic: "199612345678", role: "Cashier", branch: 3, joinDate: "2023-09-01", salary: 43000,
    commissionRate: 1.5, status: "Active", online: true, salesThisMonth: 215000,
    invoicesThisMonth: 39, attendance: 96,
    monthlySales: [170000, 185000, 200000, 210000, 225000, 215000],
    recentActivity: [
      { time: "10:55 AM", invoice: "INV-2844", amount: 11200, branch: 3 },
    ],
    permissions: cashierPerms,
  },
  {
    id: "EMP007", name: "Ruwani Karunaratne", email: "ruwani@possystem.lk", phone: "+94 72 789 0123",
    nic: "199912345678", role: "Accountant", branch: 1, joinDate: "2023-02-01", salary: 55000,
    commissionRate: 0, status: "Active", online: true, salesThisMonth: 0,
    invoicesThisMonth: 0, attendance: 100,
    monthlySales: [0, 0, 0, 0, 0, 0],
    recentActivity: [],
    permissions: accountantPerms,
  },
  {
    id: "EMP008", name: "Chaminda Rajapaksa", email: "chaminda@possystem.lk", phone: "+94 77 890 1234",
    nic: "199412345678", role: "Manager", branch: 3, joinDate: "2023-05-10", salary: 60000,
    commissionRate: 2.0, status: "Active", online: false, salesThisMonth: 310000,
    invoicesThisMonth: 55, attendance: 94,
    monthlySales: [260000, 275000, 290000, 305000, 295000, 310000],
    recentActivity: [
      { time: "Yesterday", invoice: "INV-2830", amount: 14200, branch: 3 },
    ],
    permissions: managerPerms,
  },
  {
    id: "EMP009", name: "Ishara Bandara", email: "ishara@possystem.lk", phone: "+94 76 901 2345",
    nic: "200212345678", role: "Cashier", branch: 3, joinDate: "2024-01-05", salary: 40000,
    commissionRate: 1.0, status: "Inactive", online: false, salesThisMonth: 0,
    invoicesThisMonth: 0, attendance: 0,
    monthlySales: [120000, 140000, 130000, 0, 0, 0],
    recentActivity: [],
    permissions: cashierPerms,
  },
];
