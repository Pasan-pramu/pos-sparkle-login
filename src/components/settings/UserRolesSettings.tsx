import { Check, X } from "lucide-react";

const roles = [
  {
    name: "Admin",
    color: "#9333EA",
    permissions: {
      "View All Branches": true, "Edit Invoices": true, "Delete Products": true,
      "Manage Employees": true, "View Reports": true, "Manage Settings": true,
      "Override Invoice Locks": true, "Export Data": true,
    },
  },
  {
    name: "Manager",
    color: "#2E75B6",
    permissions: {
      "View All Branches": true, "Edit Invoices": true, "Delete Products": false,
      "Manage Employees": true, "View Reports": true, "Manage Settings": false,
      "Override Invoice Locks": false, "Export Data": true,
    },
  },
  {
    name: "Cashier",
    color: "#F97316",
    permissions: {
      "View All Branches": false, "Edit Invoices": false, "Delete Products": false,
      "Manage Employees": false, "View Reports": false, "Manage Settings": false,
      "Override Invoice Locks": false, "Export Data": false,
    },
  },
  {
    name: "Accountant",
    color: "#14B8A6",
    permissions: {
      "View All Branches": true, "Edit Invoices": false, "Delete Products": false,
      "Manage Employees": false, "View Reports": true, "Manage Settings": false,
      "Override Invoice Locks": false, "Export Data": true,
    },
  },
];

const UserRolesSettings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">User Roles & Permissions</h2>
        <p className="text-pos-muted text-sm">Manage access control for each role</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {roles.map(role => (
          <div
            key={role.name}
            className="bg-pos-card rounded-xl border-l-4 border-r border-t border-b border-r-[hsl(216_44%_24%)] border-t-[hsl(216_44%_24%)] border-b-[hsl(216_44%_24%)] p-5"
            style={{ borderLeftColor: role.color }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{ backgroundColor: `${role.color}20`, color: role.color, border: `1px solid ${role.color}30` }}
                >
                  {role.name}
                </span>
              </div>
              <button className="text-[10px] px-2 py-1 rounded bg-[hsl(220_40%_8%)] text-gray-500 border border-[hsl(216_44%_24%)] cursor-not-allowed">
                Coming Soon
              </button>
            </div>

            <div className="space-y-1.5">
              {Object.entries(role.permissions).map(([perm, allowed]) => (
                <div key={perm} className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-[hsl(220_40%_8%)] transition-colors">
                  <span className="text-gray-300 text-xs">{perm}</span>
                  {allowed ? (
                    <span className="w-5 h-5 rounded-full bg-green-500/15 flex items-center justify-center">
                      <Check size={12} className="text-green-400" />
                    </span>
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-red-500/15 flex items-center justify-center">
                      <X size={12} className="text-red-400" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserRolesSettings;
