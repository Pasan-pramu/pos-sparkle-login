import { Employee, roleBgClasses, roleBorderClasses, roleAvatarBg, branchBadgeClasses, branchNames, statusClasses } from "@/data/employeeData";
import { Eye, Pencil, MoreVertical } from "lucide-react";

interface Props {
  employee: Employee;
  onView: (emp: Employee) => void;
  onEdit: (emp: Employee) => void;
}

const EmployeeCard = ({ employee, onView, onEdit }: Props) => {
  const initials = employee.name.split(" ").map(n => n[0]).join("");

  return (
    <div
      className={`bg-[hsl(219_38%_18%)] rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${roleBorderClasses[employee.role]}`}
    >
      {/* Header */}
      <div className="p-5 pb-3 flex items-center gap-4">
        <div className="relative">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm ${roleAvatarBg[employee.role]}`}>
            {initials}
          </div>
          {employee.online && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[hsl(219_38%_18%)] animate-pulse" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold truncate">{employee.name}</h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${roleBgClasses[employee.role]}`}>
              {employee.role}
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${branchBadgeClasses[employee.branch - 1]}`}>
              Branch {employee.branch} · {branchNames[employee.branch - 1]}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 py-3 grid grid-cols-3 gap-2 text-center border-t border-[hsl(216_44%_24%)]/50">
        <div>
          <p className="text-[10px] text-gray-500">Sales</p>
          <p className="text-white text-xs font-semibold tabular-nums">
            {employee.salesThisMonth > 0 ? `LKR ${(employee.salesThisMonth / 1000).toFixed(0)}K` : "—"}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-gray-500">Invoices</p>
          <p className="text-white text-xs font-semibold tabular-nums">{employee.invoicesThisMonth || "—"}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-500">Attend.</p>
          <p className="text-white text-xs font-semibold tabular-nums">{employee.attendance > 0 ? `${employee.attendance}%` : "—"}</p>
        </div>
      </div>

      {/* Salary + Status */}
      <div className="px-5 py-3 flex items-center justify-between border-t border-[hsl(216_44%_24%)]/50">
        <span className="text-gray-400 text-xs tabular-nums">
          LKR {employee.salary.toLocaleString()} / mo
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${statusClasses[employee.status]}`}>
          {employee.status}
        </span>
      </div>

      {/* Actions */}
      <div className="px-5 py-3 flex items-center gap-2 border-t border-[hsl(216_44%_24%)]/50">
        <button
          onClick={() => onView(employee)}
          className="flex-1 text-xs py-2 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white hover:border-gray-500 transition-colors flex items-center justify-center gap-1.5"
        >
          <Eye size={13} /> View Profile
        </button>
        <button
          onClick={() => onEdit(employee)}
          className="p-2 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
        >
          <Pencil size={13} />
        </button>
        <button className="p-2 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white hover:border-gray-500 transition-colors">
          <MoreVertical size={13} />
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
