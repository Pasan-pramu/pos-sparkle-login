import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, CheckCheck, ExternalLink, Settings2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MOCK_NOTIFICATIONS, NOTIFICATION_TYPE_CONFIG, formatTimeAgo,
  type AppNotification, type NotificationType,
} from "@/data/notificationData";

type FilterTab = "all" | "unread" | "stock_alert" | "approval" | "system";

const TABS: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "stock_alert", label: "Alerts" },
  { key: "approval", label: "Approvals" },
  { key: "system", label: "System" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

const NotificationPanel = ({ open, onClose }: Props) => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [tab, setTab] = useState<FilterTab>("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = notifications.filter((n) => {
    if (tab === "unread") return !n.read;
    if (tab === "stock_alert") return n.type === "stock_alert";
    if (tab === "approval") return n.type === "approval" || n.type === "invoice_unlock";
    if (tab === "system") return n.type === "system" || n.type === "summary" || n.type === "transfer";
    return true;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="relative w-full max-w-full md:max-w-[420px] bg-[hsl(220_40%_8%)] border-l border-[hsl(216_44%_24%)] h-full flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[hsl(216_44%_24%)]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <h2 className="text-white text-lg font-bold">Notifications</h2>
              {unreadCount > 0 && (
                <span className="bg-[hsl(210_55%_45%)] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <button onClick={markAllRead} className="text-[hsl(210_55%_55%)] text-xs font-medium hover:text-[hsl(210_55%_65%)] transition-colors flex items-center gap-1">
              <CheckCheck size={14} /> Mark All Read
            </button>
            <button
              onClick={() => { onClose(); navigate("/notifications"); }}
              className="text-[hsl(210_55%_55%)] text-xs font-medium hover:text-[hsl(210_55%_65%)] transition-colors flex items-center gap-1"
            >
              View All <ExternalLink size={12} />
            </button>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1.5 mt-3 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  tab === t.key
                    ? "bg-[hsl(210_55%_45%)] text-white"
                    : "bg-[hsl(219_38%_18%)] text-[hsl(215_20%_65%)] hover:text-white border border-[hsl(216_44%_24%)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notification list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center px-6">
              <div className="w-14 h-14 rounded-full bg-[hsl(219_38%_18%)] flex items-center justify-center mb-3">
                <span className="text-2xl">🔔</span>
              </div>
              <p className="text-white font-semibold text-sm">You're all caught up</p>
              <p className="text-[hsl(215_20%_65%)] text-xs mt-1">No new notifications</p>
            </div>
          ) : (
            filtered.map((n) => (
              <NotificationItem key={n.id} notification={n} onMarkRead={markRead} />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[hsl(216_44%_24%)]">
          <button
            onClick={() => { onClose(); navigate("/settings"); }}
            className="text-[hsl(215_20%_65%)] text-xs hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Settings2 size={13} /> Manage Preferences →
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const NotificationItem = ({
  notification: n,
  onMarkRead,
  fullWidth,
}: {
  notification: AppNotification;
  onMarkRead?: (id: string) => void;
  fullWidth?: boolean;
}) => {
  const config = NOTIFICATION_TYPE_CONFIG[n.type];

  const actionBtnClass = (variant: string) => {
    switch (variant) {
      case "success": return "bg-[hsl(142_71%_45%)]/15 text-[hsl(142_71%_45%)] hover:bg-[hsl(142_71%_45%)]/25";
      case "danger": return "bg-red-500/15 text-red-400 hover:bg-red-500/25";
      case "primary": return "bg-[hsl(210_55%_45%)]/15 text-[hsl(210_55%_55%)] hover:bg-[hsl(210_55%_45%)]/25";
      default: return "bg-[hsl(219_38%_18%)] text-[hsl(215_20%_65%)] hover:text-white border border-[hsl(216_44%_24%)]";
    }
  };

  return (
    <div
      onClick={() => !n.read && onMarkRead?.(n.id)}
      className={`px-5 py-3.5 hover:bg-[hsl(219_38%_18%)] transition-colors cursor-pointer border-b border-[hsl(216_44%_24%)]/50 ${
        !n.read ? "border-l-2 border-l-[hsl(210_55%_45%)]" : "border-l-2 border-l-transparent"
      }`}
    >
      <div className="flex gap-3">
        {/* Icon */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm"
          style={{ backgroundColor: config.bgColor }}
        >
          {config.emoji}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={`text-sm font-medium leading-tight ${!n.read ? "text-white" : "text-gray-400"}`}>
              {n.title}
            </p>
            {!n.read && (
              <span className="w-2 h-2 rounded-full bg-[hsl(210_55%_45%)] shrink-0 mt-1.5" />
            )}
          </div>
          <p className="text-[hsl(215_20%_65%)] text-xs mt-0.5 line-clamp-2">{n.description}</p>

          <div className="flex items-center gap-2 mt-1.5">
            {n.branch && (
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium"
                style={{ backgroundColor: `${n.branchColor}20`, color: n.branchColor }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: n.branchColor }} />
                {n.branch}
              </span>
            )}
            <span className="text-[hsl(215_20%_50%)] text-[10px]">{formatTimeAgo(n.time)}</span>
          </div>

          {/* Actions */}
          {n.actions && n.actions.length > 0 && (
            <div className="flex gap-2 mt-2">
              {n.actions.map((action) => (
                <button
                  key={action.label}
                  onClick={(e) => e.stopPropagation()}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${actionBtnClass(action.variant)}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
