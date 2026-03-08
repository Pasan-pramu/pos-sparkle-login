
export interface Permission {
  id: string;
  label: string;
  description: string;
  category: string;
}

export interface RolePermissions {
  role: string;
  color: string;
  userCount: number;
  locked?: boolean;
  permissions: Record<string, boolean>;
}

export interface UserOverride {
  id: string;
  name: string;
  avatar: string;
  role: string;
  branch: string;
  branchColor: string;
  overrides: Record<string, "default" | "force_on" | "force_off">;
}

export interface AccessLogEntry {
  id: string;
  datetime: string;
  user: string;
  action: string;
  result: "allowed" | "denied";
  branch: string;
  ip: string;
}

export const permissionCategories: { category: string; icon: string; permissions: Permission[] }[] = [
  {
    category: "POS Access",
    icon: "monitor",
    permissions: [
      { id: "pos_terminal", label: "Access POS Terminal", description: "Open and use the point of sale terminal", category: "POS Access" },
      { id: "apply_discounts", label: "Apply Discounts on Invoice", description: "Add percentage or fixed discounts to orders", category: "POS Access" },
      { id: "override_price", label: "Override Product Price", description: "Manually change the price of a product in cart", category: "POS Access" },
      { id: "process_refunds", label: "Process Refunds/Exchanges", description: "Handle customer returns and product exchanges", category: "POS Access" },
      { id: "credit_orders", label: "Place Orders on Customer Credit", description: "Allow orders without immediate full payment", category: "POS Access" },
    ],
  },
  {
    category: "Invoice Control",
    icon: "file-text",
    permissions: [
      { id: "edit_invoices", label: "Edit Invoices (within 24hrs)", description: "Modify invoices within the allowed window", category: "Invoice Control" },
      { id: "cancel_invoices", label: "Cancel Invoices", description: "Void and cancel existing invoices", category: "Invoice Control" },
      { id: "view_all_invoices", label: "View All Branch Invoices", description: "See invoices from all branches", category: "Invoice Control" },
      { id: "request_unlock", label: "Request Invoice Unlock (after 24hrs)", description: "Request admin to unlock locked invoices", category: "Invoice Control" },
      { id: "send_whatsapp", label: "Send Invoice via WhatsApp", description: "Manually send invoice copies to customers", category: "Invoice Control" },
    ],
  },
  {
    category: "Inventory",
    icon: "package",
    permissions: [
      { id: "view_stock", label: "View Stock Levels", description: "See current inventory across branches", category: "Inventory" },
      { id: "request_transfer", label: "Request Stock Transfer", description: "Initiate stock transfer between branches", category: "Inventory" },
      { id: "approve_transfer", label: "Approve Stock Transfer", description: "Authorize pending stock transfers", category: "Inventory" },
      { id: "manage_products", label: "Add/Edit Products", description: "Create new products or modify existing ones", category: "Inventory" },
      { id: "view_po", label: "View Purchase Orders", description: "Access supplier purchase order records", category: "Inventory" },
    ],
  },
  {
    category: "Financial",
    icon: "dollar-sign",
    permissions: [
      { id: "view_sales", label: "View Sales Reports", description: "Access daily and monthly sales data", category: "Financial" },
      { id: "view_profit", label: "View Profit Reports", description: "See profit margins and financial analysis", category: "Financial" },
      { id: "view_payroll", label: "View Payroll Data", description: "Access employee salary information", category: "Financial" },
      { id: "manage_expenses", label: "Add/Edit Expenses", description: "Record and modify business expenses", category: "Financial" },
      { id: "apply_promos", label: "Apply Coupon/Promo Codes", description: "Use promotional codes on orders", category: "Financial" },
    ],
  },
  {
    category: "Customer",
    icon: "users",
    permissions: [
      { id: "add_customers", label: "Add New Customers", description: "Register new customer profiles", category: "Customer" },
      { id: "edit_customers", label: "Edit Customer Details", description: "Modify existing customer information", category: "Customer" },
      { id: "manage_loyalty", label: "Manage Loyalty Points", description: "Adjust customer loyalty point balances", category: "Customer" },
      { id: "manage_credit", label: "Manage Credit Accounts", description: "Handle customer credit limits and payments", category: "Customer" },
    ],
  },
  {
    category: "System",
    icon: "settings",
    permissions: [
      { id: "manage_users", label: "Add/Remove Users", description: "Create or delete user accounts", category: "System" },
      { id: "change_settings", label: "Change System Settings", description: "Modify POS system configuration", category: "System" },
      { id: "view_audit", label: "View Audit Logs", description: "Access system activity logs", category: "System" },
      { id: "manage_branches", label: "Manage Branches", description: "Add, edit, or disable branch locations", category: "System" },
    ],
  },
];

const allPermissionIds = permissionCategories.flatMap(c => c.permissions.map(p => p.id));

const makePerms = (on: string[]): Record<string, boolean> => {
  const r: Record<string, boolean> = {};
  allPermissionIds.forEach(id => { r[id] = on.includes(id); });
  return r;
};

export const roleDefaults: RolePermissions[] = [
  {
    role: "Admin",
    color: "#9333EA",
    userCount: 2,
    locked: true,
    permissions: makePerms(allPermissionIds),
  },
  {
    role: "Manager",
    color: "#2E75B6",
    userCount: 4,
    permissions: makePerms([
      "pos_terminal", "apply_discounts", "override_price", "process_refunds", "credit_orders",
      "edit_invoices", "cancel_invoices", "view_all_invoices", "request_unlock", "send_whatsapp",
      "view_stock", "request_transfer", "approve_transfer", "manage_products", "view_po",
      "view_sales", "view_profit", "view_payroll", "manage_expenses", "apply_promos",
      "add_customers", "edit_customers", "manage_loyalty", "manage_credit",
    ]),
  },
  {
    role: "Cashier",
    color: "#F97316",
    userCount: 12,
    permissions: makePerms([
      "pos_terminal", "apply_discounts", "process_refunds", "send_whatsapp",
      "view_stock", "request_transfer",
      "apply_promos",
      "add_customers", "edit_customers", "manage_loyalty",
    ]),
  },
  {
    role: "Accountant",
    color: "#14B8A6",
    userCount: 4,
    permissions: makePerms([
      "view_all_invoices",
      "view_stock", "view_po",
      "view_sales", "view_profit", "view_payroll", "manage_expenses",
      "view_audit",
    ]),
  },
];

export const userOverrides: UserOverride[] = [
  {
    id: "u1",
    name: "Priya Perera",
    avatar: "PP",
    role: "Cashier",
    branch: "Branch 01 — Colombo",
    branchColor: "#EF4444",
    overrides: { apply_discounts: "force_off", override_price: "force_off" },
  },
  {
    id: "u2",
    name: "Ashan De Silva",
    avatar: "AD",
    role: "Manager",
    branch: "Branch 02 — Kandy",
    branchColor: "#2E75B6",
    overrides: { view_all_invoices: "force_on", manage_branches: "force_on" },
  },
  {
    id: "u3",
    name: "Ruwan Jayasinghe",
    avatar: "RJ",
    role: "Cashier",
    branch: "Branch 01 — Colombo",
    branchColor: "#EF4444",
    overrides: {},
  },
  {
    id: "u4",
    name: "Nimesha Bandara",
    avatar: "NB",
    role: "Manager",
    branch: "Branch 03 — Galle",
    branchColor: "#22C55E",
    overrides: { view_payroll: "force_off" },
  },
  {
    id: "u5",
    name: "Kamal Wickrama",
    avatar: "KW",
    role: "Accountant",
    branch: "All Branches",
    branchColor: "#14B8A6",
    overrides: { manage_expenses: "force_off" },
  },
];

export const accessLog: AccessLogEntry[] = [
  { id: "l1", datetime: "2025-05-28 14:32:10", user: "Priya Perera", action: "Attempted to apply 20% discount", result: "denied", branch: "Branch 01", ip: "192.168.1.45" },
  { id: "l2", datetime: "2025-05-28 14:15:00", user: "Ashan De Silva", action: "Logged into POS Terminal", result: "allowed", branch: "Branch 02", ip: "192.168.2.12" },
  { id: "l3", datetime: "2025-05-28 13:50:22", user: "Ruwan Jayasinghe", action: "Processed refund #RF-0421", result: "allowed", branch: "Branch 01", ip: "192.168.1.46" },
  { id: "l4", datetime: "2025-05-28 13:22:05", user: "Priya Perera", action: "Attempted to override product price", result: "denied", branch: "Branch 01", ip: "192.168.1.45" },
  { id: "l5", datetime: "2025-05-28 12:00:00", user: "Admin", action: "Changed role permissions for Cashier", result: "allowed", branch: "System", ip: "10.0.0.1" },
  { id: "l6", datetime: "2025-05-28 11:45:33", user: "Nimesha Bandara", action: "Approved stock transfer #TRF-0155", result: "allowed", branch: "Branch 03", ip: "192.168.3.20" },
  { id: "l7", datetime: "2025-05-28 11:10:18", user: "Kamal Wickrama", action: "Attempted to add expense record", result: "denied", branch: "All", ip: "192.168.1.100" },
  { id: "l8", datetime: "2025-05-28 10:30:00", user: "Ashan De Silva", action: "Viewed Branch 03 invoices", result: "allowed", branch: "Branch 03", ip: "192.168.2.12" },
  { id: "l9", datetime: "2025-05-27 17:00:00", user: "Admin", action: "Disabled discount permission for Priya", result: "allowed", branch: "System", ip: "10.0.0.1" },
  { id: "l10", datetime: "2025-05-27 16:22:14", user: "Ruwan Jayasinghe", action: "Attempted to view profit reports", result: "denied", branch: "Branch 01", ip: "192.168.1.46" },
];
