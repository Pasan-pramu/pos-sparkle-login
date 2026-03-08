export interface SystemUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: "Admin" | "Manager" | "Cashier" | "Accountant";
  branch: string;
  branchColor: string;
  status: "active" | "suspended" | "pending";
  lastLogin: string | null;
  twoFA: boolean;
  isOwner?: boolean;
  activeSession?: { device: string; lastActivity: string } | null;
}

export const roleColors: Record<string, string> = {
  Admin: "#9333EA",
  Manager: "#2E75B6",
  Cashier: "#F97316",
  Accountant: "#14B8A6",
};

export const branchList = [
  { name: "Branch 01 — Colombo", color: "#EF4444", short: "Colombo" },
  { name: "Branch 02 — Kandy", color: "#2E75B6", short: "Kandy" },
  { name: "Branch 03 — Galle", color: "#22C55E", short: "Galle" },
];

export const systemUsers: SystemUser[] = [
  {
    id: "u0", name: "Dilshan Fernando", email: "dilshan@possystem.lk", phone: "+94 77 123 4567",
    avatar: "DF", role: "Admin", branch: "All Branches", branchColor: "#9333EA",
    status: "active", lastLogin: "10 min ago", twoFA: true, isOwner: true,
    activeSession: { device: "Dashboard", lastActivity: "Just now" },
  },
  {
    id: "u1", name: "Ashan De Silva", email: "ashan@possystem.lk", phone: "+94 77 234 5678",
    avatar: "AD", role: "Manager", branch: "Branch 02 — Kandy", branchColor: "#2E75B6",
    status: "active", lastLogin: "2 hours ago", twoFA: true,
    activeSession: { device: "POS Terminal", lastActivity: "5 min ago" },
  },
  {
    id: "u2", name: "Priya Perera", email: "priya@possystem.lk", phone: "+94 71 345 6789",
    avatar: "PP", role: "Cashier", branch: "Branch 01 — Colombo", branchColor: "#EF4444",
    status: "active", lastLogin: "30 min ago", twoFA: false,
    activeSession: { device: "POS Terminal", lastActivity: "2 min ago" },
  },
  {
    id: "u3", name: "Ruwan Jayasinghe", email: "ruwan@possystem.lk", phone: "+94 76 456 7890",
    avatar: "RJ", role: "Cashier", branch: "Branch 01 — Colombo", branchColor: "#EF4444",
    status: "active", lastLogin: "1 hour ago", twoFA: false, activeSession: null,
  },
  {
    id: "u4", name: "Nimesha Bandara", email: "nimesha@possystem.lk", phone: "+94 75 567 8901",
    avatar: "NB", role: "Manager", branch: "Branch 03 — Galle", branchColor: "#22C55E",
    status: "active", lastLogin: "4 hours ago", twoFA: true, activeSession: null,
  },
  {
    id: "u5", name: "Kamal Wickrama", email: "kamal@possystem.lk", phone: "+94 77 678 9012",
    avatar: "KW", role: "Accountant", branch: "All Branches", branchColor: "#14B8A6",
    status: "active", lastLogin: "Yesterday", twoFA: true, activeSession: null,
  },
  {
    id: "u6", name: "Saman Kumara", email: "saman@possystem.lk", phone: "+94 71 789 0123",
    avatar: "SK", role: "Cashier", branch: "Branch 02 — Kandy", branchColor: "#2E75B6",
    status: "suspended", lastLogin: "2 weeks ago", twoFA: false, activeSession: null,
  },
  {
    id: "u7", name: "Lakshmi Ranasinghe", email: "lakshmi@possystem.lk", phone: "+94 76 890 1234",
    avatar: "LR", role: "Cashier", branch: "Branch 03 — Galle", branchColor: "#22C55E",
    status: "pending", lastLogin: null, twoFA: false, activeSession: null,
  },
  {
    id: "u8", name: "Chaminda Peris", email: "chaminda@possystem.lk", phone: "+94 75 901 2345",
    avatar: "CP", role: "Manager", branch: "Branch 01 — Colombo", branchColor: "#EF4444",
    status: "active", lastLogin: "3 hours ago", twoFA: true,
    activeSession: { device: "Dashboard", lastActivity: "15 min ago" },
  },
];

export const roleDescriptions: Record<string, string[]> = {
  Admin: ["Full system access across all branches", "Manage users, settings & permissions", "Override invoices and view audit logs"],
  Manager: ["Manage POS, inventory & employees", "View branch reports & approve transfers", "Handle customer accounts & discounts"],
  Cashier: ["Access POS terminal for sales", "Process basic refunds & exchanges", "Register & look up customers"],
  Accountant: ["View financial & sales reports", "Access payroll & expense data", "Read-only access to all branches"],
};
