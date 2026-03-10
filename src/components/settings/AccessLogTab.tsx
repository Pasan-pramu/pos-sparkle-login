
import { accessLog } from "@/data/permissionData";
import { cn } from "@/lib/utils";

const AccessLogTab = () => {
  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">Every login, permission change, and denied action across the system.</p>

      <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[hsl(216_44%_20%)]">
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider">Date / Time</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider">User</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Action Attempted</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider">Result</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Branch</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">IP Address</th>
            </tr>
          </thead>
          <tbody>
            {accessLog.map((entry, i) => (
              <tr
                key={entry.id}
                className={cn(
                  "border-t border-[hsl(216_44%_24%)] transition-colors",
                  entry.result === "denied" ? "bg-[#EF4444]/5" : "bg-[#22C55E]/3",
                  i % 2 === 0 ? "" : "bg-opacity-50"
                )}
              >
                <td className="py-3 px-4 text-gray-400 text-xs font-mono whitespace-nowrap">{entry.datetime}</td>
                <td className="py-3 px-4 text-white text-xs font-medium">{entry.user}</td>
                <td className="py-3 px-4 text-gray-300 text-xs hidden md:table-cell">{entry.action}</td>
                <td className="py-3 px-4">
                  <span className={cn(
                    "text-[10px] px-2.5 py-1 rounded-full font-semibold",
                    entry.result === "allowed"
                      ? "bg-[#22C55E]/15 text-[#22C55E]"
                      : "bg-[#EF4444]/15 text-[#EF4444]"
                  )}>
                    {entry.result === "allowed" ? "Allowed" : "Denied"}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-400 text-xs hidden lg:table-cell">{entry.branch}</td>
                <td className="py-3 px-4 text-gray-500 text-xs font-mono hidden lg:table-cell">{entry.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccessLogTab;
