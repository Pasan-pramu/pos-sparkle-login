
import { useState } from "react";
import { cn } from "@/lib/utils";
import RoleDefaultsTab from "./RoleDefaultsTab";
import UserPermissionsTab from "./UserPermissionsTab";
import AccessLogTab from "./AccessLogTab";

const tabs = [
  { id: "roles", label: "Role Defaults" },
  { id: "users", label: "User Permissions" },
  { id: "log", label: "Access Log" },
];

const UserRolesSettings = () => {
  const [activeTab, setActiveTab] = useState("roles");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">Access & Permissions</h2>
        <p className="text-gray-400 text-sm">Control who can access what across all branches</p>
      </div>

      {/* Tab pills */}
      <div className="flex gap-1.5">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "bg-[#2E75B6] text-white"
                : "bg-[hsl(220_40%_8%)] text-gray-400 hover:text-white border border-[hsl(216_44%_24%)]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "roles" && <RoleDefaultsTab />}
      {activeTab === "users" && <UserPermissionsTab />}
      {activeTab === "log" && <AccessLogTab />}
    </div>
  );
};

export default UserRolesSettings;
