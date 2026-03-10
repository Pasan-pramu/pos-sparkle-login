import { useState, useMemo } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import EmployeeCard from "@/components/employees/EmployeeCard";
import EmployeeDetailPanel from "@/components/employees/EmployeeDetailPanel";
import EmployeeFormModal from "@/components/employees/EmployeeFormModal";
import { employees as mockEmployees, Employee, EmployeeRole, branchNames } from "@/data/employeeData";
import { Search, Plus, Users, Shield, DollarSign, UserCheck, Menu } from "lucide-react";

const roleOptions: EmployeeRole[] = ["Admin", "Manager", "Cashier", "Accountant"];

const Employees = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState<number | null>(null);
  const [roleFilter, setRoleFilter] = useState<EmployeeRole | "">("");
  const [viewEmployee, setViewEmployee] = useState<Employee | null>(null);
  const [editEmployee, setEditEmployee] = useState<Employee | null | "new">(null);

  const filtered = useMemo(() => {
    return mockEmployees.filter(emp => {
      if (search && !emp.name.toLowerCase().includes(search.toLowerCase()) && !emp.email.toLowerCase().includes(search.toLowerCase())) return false;
      if (branchFilter && emp.branch !== branchFilter) return false;
      if (roleFilter && emp.role !== roleFilter) return false;
      return true;
    });
  }, [search, branchFilter, roleFilter]);

  const stats = useMemo(() => ({
    total: mockEmployees.length,
    active: mockEmployees.filter(e => e.status === "Active").length,
    totalSalary: mockEmployees.reduce((s, e) => s + e.salary, 0),
    online: mockEmployees.filter(e => e.online).length,
  }), []);

  const branchPillColors = [
    "border-red-500/50 text-red-400 hover:bg-red-500/10",
    "border-blue-500/50 text-blue-400 hover:bg-blue-500/10",
    "border-green-500/50 text-green-400 hover:bg-green-500/10",
  ];
  const branchPillActive = [
    "bg-red-500/20 border-red-500 text-red-400",
    "bg-blue-500/20 border-blue-500 text-blue-400",
    "bg-green-500/20 border-green-500 text-green-400",
  ];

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
        {/* Top Bar */}
        <div className="bg-[hsl(220_44%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileSidebarOpen(true)} className="md:hidden text-gray-400 hover:text-white">
                <Menu size={22} />
              </button>
              <h1 className="text-white text-xl font-bold">Employee Management</h1>
            </div>

            <div className="flex-1 flex flex-wrap items-center gap-3 lg:justify-end">
              {/* Search */}
              <div className="relative flex-1 max-w-xs">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  className="w-full bg-[hsl(220_40%_11%)] border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-3 py-2 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[hsl(210_55%_45%)] transition-colors"
                  placeholder="Search employees..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              {/* Branch pills */}
              <div className="flex gap-1.5">
                {[1, 2, 3].map(b => (
                  <button
                    key={b}
                    onClick={() => setBranchFilter(branchFilter === b ? null : b)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${branchFilter === b ? branchPillActive[b - 1] : branchPillColors[b - 1]}`}
                  >
                    {branchNames[b - 1]}
                  </button>
                ))}
              </div>

              {/* Role filter */}
              <select
                className="bg-[hsl(220_40%_11%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-gray-400 text-sm focus:outline-none focus:border-[hsl(210_55%_45%)]"
                value={roleFilter}
                onChange={e => setRoleFilter(e.target.value as EmployeeRole | "")}
              >
                <option value="">All Roles</option>
                {roleOptions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>

              {/* Add button */}
              <button
                onClick={() => setEditEmployee("new")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_26%)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Plus size={16} /> Add Employee
              </button>
            </div>
          </div>
        </div>

        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, label: "Total Employees", value: stats.total, color: "text-blue-400", bg: "bg-blue-500/10" },
              { icon: UserCheck, label: "Active Now", value: stats.active, color: "text-green-400", bg: "bg-green-500/10" },
              { icon: DollarSign, label: "Monthly Payroll", value: `LKR ${(stats.totalSalary / 1000).toFixed(0)}K`, color: "text-purple-400", bg: "bg-purple-500/10" },
              { icon: Shield, label: "Online", value: stats.online, color: "text-orange-400", bg: "bg-orange-500/10" },
            ].map(card => (
              <div key={card.label} className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4 transition-transform hover:scale-[1.02]">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
                    <card.icon size={20} className={card.color} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px]">{card.label}</p>
                    <p className="text-white text-lg font-bold tabular-nums">{card.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Employee Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(emp => (
              <EmployeeCard
                key={emp.id}
                employee={emp}
                onView={setViewEmployee}
                onEdit={setEditEmployee}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-sm">No employees match your filters.</p>
            </div>
          )}
        </main>
      </div>

      <MobileBottomNav />

      {/* Detail Panel */}
      {viewEmployee && (
        <EmployeeDetailPanel
          employee={viewEmployee}
          onClose={() => setViewEmployee(null)}
          onEdit={(emp) => { setViewEmployee(null); setEditEmployee(emp); }}
        />
      )}

      {/* Form Modal */}
      {editEmployee && (
        <EmployeeFormModal
          employee={editEmployee === "new" ? null : editEmployee}
          onClose={() => setEditEmployee(null)}
          onSave={() => setEditEmployee(null)}
        />
      )}
    </div>
  );
};

export default Employees;
