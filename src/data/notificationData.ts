export type NotificationType = "stock_alert" | "approval" | "invoice_unlock" | "transfer" | "customer" | "summary" | "system";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  branch?: string;
  branchColor?: string;
  time: Date;
  read: boolean;
  actions?: NotificationAction[];
}

export interface NotificationAction {
  label: string;
  variant: "primary" | "success" | "danger" | "ghost";
}

export const NOTIFICATION_TYPE_CONFIG: Record<NotificationType, { color: string; bgColor: string; emoji: string }> = {
  stock_alert: { color: "#EF4444", bgColor: "rgba(239,68,68,0.15)", emoji: "📦" },
  approval: { color: "#F59E0B", bgColor: "rgba(245,158,11,0.15)", emoji: "✋" },
  invoice_unlock: { color: "#EAB308", bgColor: "rgba(234,179,8,0.15)", emoji: "🔓" },
  transfer: { color: "#3B82F6", bgColor: "rgba(59,130,246,0.15)", emoji: "🔄" },
  customer: { color: "#22C55E", bgColor: "rgba(34,197,94,0.15)", emoji: "👤" },
  summary: { color: "#3B82F6", bgColor: "rgba(59,130,246,0.15)", emoji: "📊" },
  system: { color: "#3B82F6", bgColor: "rgba(59,130,246,0.15)", emoji: "ℹ️" },
};

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1", type: "stock_alert",
    title: "ISO 100 Whey — Branch 02 Kandy critically low",
    description: "Current stock: 2 units (Reorder level: 10)",
    branch: "Kandy", branchColor: "#3B82F6",
    time: new Date(Date.now() - 5 * 60 * 1000), read: false,
    actions: [{ label: "Transfer Stock →", variant: "primary" }],
  },
  {
    id: "n2", type: "approval",
    title: "Cashier Ruwan requested 15% discount",
    description: "Customer: Nimal Fernando | Order: LKR 18,500",
    branch: "Colombo", branchColor: "#EF4444",
    time: new Date(Date.now() - 12 * 60 * 1000), read: false,
    actions: [{ label: "✅ Approve", variant: "success" }, { label: "❌ Reject", variant: "danger" }],
  },
  {
    id: "n3", type: "invoice_unlock",
    title: "Invoice #INV-2847 unlock requested by Manager Ashan",
    description: "Branch 01 · Colombo | Reason: Customer overpaid",
    branch: "Colombo", branchColor: "#EF4444",
    time: new Date(Date.now() - 25 * 60 * 1000), read: false,
    actions: [{ label: "Approve Unlock", variant: "success" }, { label: "Deny", variant: "danger" }],
  },
  {
    id: "n4", type: "transfer",
    title: "Transfer #TRF-0142 received at Branch 03 Galle",
    description: "25x ISO 100, 10x Creatine — confirmed received",
    branch: "Galle", branchColor: "#22C55E",
    time: new Date(Date.now() - 45 * 60 * 1000), read: false,
    actions: [{ label: "View Transfer", variant: "ghost" }],
  },
  {
    id: "n5", type: "customer",
    title: "New wholesale customer: Fitness Zone Gym",
    description: "Added by Cashier Priya — Branch 01",
    branch: "Colombo", branchColor: "#EF4444",
    time: new Date(Date.now() - 2 * 3600 * 1000), read: true,
    actions: [{ label: "View Customer", variant: "ghost" }],
  },
  {
    id: "n6", type: "stock_alert",
    title: "Creatine Monohydrate 1kg — Branch 01 below reorder",
    description: "Current stock: 4 units (Reorder level: 8)",
    branch: "Colombo", branchColor: "#EF4444",
    time: new Date(Date.now() - 3 * 3600 * 1000), read: true,
    actions: [{ label: "Transfer Stock →", variant: "primary" }],
  },
  {
    id: "n7", type: "summary",
    title: "Today's Summary — All Branches",
    description: "Revenue: LKR 245,000 | Invoices: 67 | Top: Branch 02",
    time: new Date(Date.now() - 6 * 3600 * 1000), read: true,
    actions: [{ label: "View Report", variant: "ghost" }],
  },
  {
    id: "n8", type: "approval",
    title: "Manager Nuwan approved 10% discount",
    description: "Customer: Asanka T. | Order: LKR 32,400 | Branch 02",
    branch: "Kandy", branchColor: "#3B82F6",
    time: new Date(Date.now() - 8 * 3600 * 1000), read: true,
  },
  {
    id: "n9", type: "system",
    title: "System backup completed successfully",
    description: "All branch data backed up — 2.4GB",
    time: new Date(Date.now() - 24 * 3600 * 1000), read: true,
  },
  {
    id: "n10", type: "transfer",
    title: "Transfer #TRF-0141 dispatched to Branch 02",
    description: "15x Gold Standard Whey, 20x BCAA Powder",
    branch: "Kandy", branchColor: "#3B82F6",
    time: new Date(Date.now() - 26 * 3600 * 1000), read: true,
    actions: [{ label: "View Transfer", variant: "ghost" }],
  },
  {
    id: "n11", type: "customer",
    title: "Customer Kamal upgraded to Wholesale tier",
    description: "Approved by Admin — Branch 01 Colombo",
    branch: "Colombo", branchColor: "#EF4444",
    time: new Date(Date.now() - 48 * 3600 * 1000), read: true,
  },
  {
    id: "n12", type: "stock_alert",
    title: "C4 Pre-Workout Blue Razz — Branch 03 out of stock",
    description: "Current stock: 0 units (Reorder level: 5)",
    branch: "Galle", branchColor: "#22C55E",
    time: new Date(Date.now() - 72 * 3600 * 1000), read: true,
    actions: [{ label: "Transfer Stock →", variant: "primary" }],
  },
];

export const formatTimeAgo = (date: Date): string => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString("en-LK", { month: "short", day: "numeric" });
};

export const groupNotificationsByDate = (notifications: AppNotification[]) => {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayStart = new Date(todayStart.getTime() - 86400000);
  const weekStart = new Date(todayStart.getTime() - 7 * 86400000);

  const groups: { label: string; items: AppNotification[] }[] = [
    { label: "Today", items: [] },
    { label: "Yesterday", items: [] },
    { label: "This Week", items: [] },
    { label: "Older", items: [] },
  ];

  notifications.forEach((n) => {
    if (n.time >= todayStart) groups[0].items.push(n);
    else if (n.time >= yesterdayStart) groups[1].items.push(n);
    else if (n.time >= weekStart) groups[2].items.push(n);
    else groups[3].items.push(n);
  });

  return groups.filter((g) => g.items.length > 0);
};
