import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import GeneralSettings from "@/components/settings/GeneralSettings";
import BranchesSettings from "@/components/settings/BranchesSettings";
import InvoiceSecuritySettings from "@/components/settings/InvoiceSecuritySettings";
import PaymentMethodsSettings from "@/components/settings/PaymentMethodsSettings";
import LoyaltyProgramSettings from "@/components/settings/LoyaltyProgramSettings";
import NotificationsSettings from "@/components/settings/NotificationsSettings";
import UserRolesSettings from "@/components/settings/UserRolesSettings";
import AuditLogSettings from "@/components/settings/AuditLogSettings";
import {
  Settings2, Building2, Shield, CreditCard, Star, Bell, Users, FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { id: "general", label: "General", icon: Settings2 },
  { id: "branches", label: "Branches", icon: Building2 },
  { id: "invoice-security", label: "Invoice Security", icon: Shield, critical: true },
  { id: "payment", label: "Payment Methods", icon: CreditCard },
  { id: "loyalty", label: "Loyalty Program", icon: Star },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "roles", label: "User Roles & Permissions", icon: Users },
  { id: "audit", label: "Audit Log", icon: FileText },
];

const Settings = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("general");

  const renderSection = () => {
    switch (activeSection) {
      case "general": return <GeneralSettings />;
      case "branches": return <BranchesSettings />;
      case "invoice-security": return <InvoiceSecuritySettings />;
      case "payment": return <PaymentMethodsSettings />;
      case "loyalty": return <LoyaltyProgramSettings />;
      case "notifications": return <NotificationsSettings />;
      case "roles": return <UserRolesSettings />;
      case "audit": return <AuditLogSettings />;
      default: return <GeneralSettings />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_6%)]">
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}
      <div className="flex-1 flex flex-col min-h-screen pb-16 md:pb-0">
        <TopBar onToggleSidebar={() => setMobileSidebarOpen(true)} />
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Mobile: horizontal scroll tabs */}
          <div className="md:hidden flex gap-1 overflow-x-auto p-3 border-b border-[hsl(216_44%_24%)] bg-[hsl(220_40%_8%)] shrink-0">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs whitespace-nowrap transition-colors shrink-0",
                  activeSection === item.id
                    ? "bg-pos-accent text-white"
                    : "text-gray-500 hover:text-gray-300 bg-pos-card"
                )}
              >
                <item.icon size={14} />
                {item.label}
                {item.critical && (
                  <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop: side menu */}
          <div className="hidden md:flex flex-col w-[220px] shrink-0 bg-[hsl(220_40%_8%)] border-r border-[hsl(216_44%_24%)] p-3 overflow-y-auto">
            <p className="text-pos-muted text-[10px] font-semibold uppercase tracking-wider mb-3 px-2">Settings</p>
            <nav className="space-y-0.5">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors relative",
                    activeSection === item.id
                      ? "bg-pos-card text-white"
                      : "text-gray-500 hover:bg-pos-card/50 hover:text-gray-300"
                  )}
                >
                  {activeSection === item.id && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-pos-accent rounded-r-full" />
                  )}
                  <item.icon size={16} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                  {item.critical && (
                    <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse ml-auto shrink-0" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 lg:p-6 overflow-y-auto">
            {renderSection()}
          </div>
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default Settings;
