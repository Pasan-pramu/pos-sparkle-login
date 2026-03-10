import { Employee, roleBgClasses, roleAvatarBg, branchBadgeClasses, branchNames, statusClasses } from "@/data/employeeData";
import { X, Check, XIcon, Mail, Phone, CreditCard, Calendar, Building2, Shield } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

interface Props {
  employee: Employee;
  onClose: () => void;
  onEdit: (emp: Employee) => void;
}

const EmployeeDetailPanel = ({ employee, onClose, onEdit }: Props) => {
  const initials = employee.name.split(" ").map(n => n[0]).join("");
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const chartData = employee.monthlySales.map((v, i) => ({ month: months[i], sales: v }));

  const commission = employee.salesThisMonth * (employee.commissionRate / 100);
  const totalEarnings = employee.salary + commission;
  const basePercent = totalEarnings > 0 ? (employee.salary / totalEarnings) * 100 : 100;

  // Mini attendance calendar
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-full md:max-w-[500px] bg-[hsl(220_40%_11%)] z-50 overflow-y-auto border-l border-[hsl(216_44%_24%)] animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 border-b border-[hsl(216_44%_24%)] flex items-start gap-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0 ${roleAvatarBg[employee.role]}`}>
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-white text-lg font-bold">{employee.name}</h2>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className={`text-xs px-2.5 py-0.5 rounded-full border ${roleBgClasses[employee.role]}`}>{employee.role}</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full ${branchBadgeClasses[employee.branch - 1]}`}>
                Branch {employee.branch}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusClasses[employee.status]}`}>{employee.status}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(employee)}
              className="text-xs px-3 py-1.5 rounded-lg bg-[hsl(210_55%_45%)] text-white hover:bg-[hsl(210_55%_50%)] transition-colors"
            >
              Edit
            </button>
            <button onClick={onClose} className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[hsl(219_38%_18%)] transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Personal Info */}
        <div className="p-6 border-b border-[hsl(216_44%_24%)]">
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Mail, label: "Email", value: employee.email },
              { icon: Phone, label: "Phone", value: employee.phone },
              { icon: CreditCard, label: "NIC", value: employee.nic },
              { icon: Calendar, label: "Join Date", value: employee.joinDate },
              { icon: Building2, label: "Branch", value: `${branchNames[employee.branch - 1]}` },
              { icon: Shield, label: "Role", value: employee.role },
            ].map(field => (
              <div key={field.label} className="flex items-start gap-2">
                <field.icon size={14} className="text-gray-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-gray-500 text-[10px]">{field.label}</p>
                  <p className="text-white text-xs">{field.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Salary */}
        <div className="p-6 border-b border-[hsl(216_44%_24%)]">
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Salary & Earnings</h3>
          <div className="bg-[hsl(219_38%_18%)] rounded-xl p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-[10px] text-gray-500">Base Salary</p>
                <p className="text-white text-sm font-semibold tabular-nums">LKR {employee.salary.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Commission</p>
                <p className="text-white text-sm font-semibold tabular-nums">{employee.commissionRate}%</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">This Month</p>
                <p className="text-green-400 text-sm font-semibold tabular-nums">LKR {totalEarnings.toLocaleString()}</p>
              </div>
            </div>
            <div className="h-2 rounded-full bg-[hsl(220_40%_11%)] overflow-hidden flex">
              <div className="h-full bg-blue-500 rounded-l-full" style={{ width: `${basePercent}%` }} />
              <div className="h-full bg-green-500 rounded-r-full" style={{ width: `${100 - basePercent}%` }} />
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-blue-400">● Base</span>
              <span className="text-green-400">● Commission</span>
            </div>
          </div>
        </div>

        {/* Attendance Calendar */}
        <div className="p-6 border-b border-[hsl(216_44%_24%)]">
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Attendance — {today.toLocaleString("default", { month: "long" })}</h3>
          <div className="grid grid-cols-7 gap-1 text-center">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i} className="text-gray-500 text-[10px] py-1">{d}</span>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayOfWeek = new Date(today.getFullYear(), today.getMonth(), day).getDay();
              const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
              const isPast = day <= today.getDate();
              let dotColor = "bg-gray-700";
              if (isPast && !isWeekend) {
                const rand = Math.random();
                dotColor = rand > 0.08 ? "bg-green-500" : rand > 0.04 ? "bg-yellow-500" : "bg-red-500";
              } else if (isWeekend) {
                dotColor = "bg-gray-700/50";
              }
              return (
                <div key={day} className="flex flex-col items-center py-1">
                  <span className="text-gray-400 text-[10px]">{day}</span>
                  {isPast && <div className={`w-1.5 h-1.5 rounded-full mt-0.5 ${dotColor}`} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sales Performance */}
        {employee.salesThisMonth > 0 && (
          <div className="p-6 border-b border-[hsl(216_44%_24%)]">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Sales Performance (Last 6 Months)</h3>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: "hsl(219,38%,18%)", border: "1px solid hsl(216,44%,24%)", borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: "#9ca3af" }}
                    formatter={(v: number) => [`LKR ${v.toLocaleString()}`, "Sales"]}
                  />
                  <Bar dataKey="sales" fill="hsl(210,55%,45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        {employee.recentActivity.length > 0 && (
          <div className="p-6 border-b border-[hsl(216_44%_24%)]">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Recent Activity</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {employee.recentActivity.map((act, i) => (
                <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[hsl(219_38%_18%)]">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 text-[10px] w-16">{act.time}</span>
                    <span className="text-white text-xs font-medium">{act.invoice}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${branchBadgeClasses[act.branch - 1]}`}>B{act.branch}</span>
                  </div>
                  <span className="text-white text-xs font-semibold tabular-nums">LKR {act.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Permissions */}
        <div className="p-6">
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Permissions</h3>
          <div className="space-y-2">
            {employee.permissions.map((perm, i) => (
              <div key={i} className="flex items-center gap-3 py-1.5">
                {perm.allowed ? (
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check size={12} className="text-green-400" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center">
                    <XIcon size={12} className="text-red-400" />
                  </div>
                )}
                <span className={`text-sm ${perm.allowed ? "text-gray-300" : "text-gray-500"}`}>{perm.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeDetailPanel;
