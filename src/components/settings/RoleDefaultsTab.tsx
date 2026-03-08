
import { useState } from "react";
import { ChevronDown, ChevronRight, Lock, Monitor, FileText, Package, DollarSign, Users, Settings } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { permissionCategories, roleDefaults, type RolePermissions } from "@/data/permissionData";
import { toast } from "@/hooks/use-toast";

const categoryIcons: Record<string, React.ReactNode> = {
  "POS Access": <Monitor size={14} />,
  "Invoice Control": <FileText size={14} />,
  "Inventory": <Package size={14} />,
  "Financial": <DollarSign size={14} />,
  "Customer": <Users size={14} />,
  "System": <Settings size={14} />,
};

const RoleDefaultsTab = () => {
  const [roles, setRoles] = useState<RolePermissions[]>(roleDefaults);
  const [expanded, setExpanded] = useState<string[]>(["Admin"]);

  const toggleExpand = (role: string) => {
    setExpanded(prev => prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]);
  };

  const togglePermission = (roleIdx: number, permId: string) => {
    if (roles[roleIdx].locked) return;
    setRoles(prev => {
      const next = [...prev];
      next[roleIdx] = {
        ...next[roleIdx],
        permissions: { ...next[roleIdx].permissions, [permId]: !next[roleIdx].permissions[permId] },
      };
      return next;
    });
  };

  const handleSave = (roleName: string) => {
    toast({ title: "Permissions Saved", description: `Default permissions for ${roleName} updated.` });
  };

  return (
    <div className="space-y-4">
      {roles.map((role, roleIdx) => {
        const isExpanded = expanded.includes(role.role);
        return (
          <div key={role.role} className="bg-[hsl(216_44%_16%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
            {/* Header */}
            <button
              onClick={() => toggleExpand(role.role)}
              className="w-full flex items-center justify-between p-5 hover:bg-[hsl(216_44%_18%)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-xs px-3 py-1.5 rounded-full font-bold"
                  style={{ backgroundColor: `${role.color}20`, color: role.color, border: `1px solid ${role.color}40` }}
                >
                  {role.role}
                </span>
                <span className="text-gray-400 text-sm">{role.userCount} users have this role</span>
                {role.locked && (
                  <span className="flex items-center gap-1 text-[10px] text-gray-500 bg-[hsl(220_40%_8%)] px-2 py-0.5 rounded-full">
                    <Lock size={10} /> All permissions locked
                  </span>
                )}
              </div>
              {isExpanded ? <ChevronDown size={18} className="text-gray-400" /> : <ChevronRight size={18} className="text-gray-400" />}
            </button>

            {/* Permission Grid */}
            {isExpanded && (
              <div className="border-t border-[hsl(216_44%_24%)] px-5 pb-5">
                {permissionCategories.map(cat => (
                  <div key={cat.category} className="mt-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-gray-400">{categoryIcons[cat.category]}</span>
                      <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">{cat.category}</h4>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                      {cat.permissions.map(perm => {
                        const isOn = role.permissions[perm.id];
                        return (
                          <div
                            key={perm.id}
                            className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-[hsl(220_40%_8%)] hover:bg-[hsl(220_40%_10%)] transition-colors"
                          >
                            <div className="flex-1 min-w-0 mr-3">
                              <p className="text-sm text-white truncate">{perm.label}</p>
                              <p className="text-[11px] text-gray-500 truncate">{perm.description}</p>
                            </div>
                            <Switch
                              checked={isOn}
                              onCheckedChange={() => togglePermission(roleIdx, perm.id)}
                              disabled={role.locked}
                              className={role.locked ? "opacity-50" : ""}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
                {!role.locked && (
                  <div className="mt-5 flex justify-end">
                    <Button
                      onClick={() => handleSave(role.role)}
                      className="bg-[#2E75B6] hover:bg-[#2565A0] text-white px-6"
                    >
                      Save {role.role} Defaults
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default RoleDefaultsTab;
