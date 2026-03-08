import { receivingLog } from "@/data/supplierData";

const ReceivingLogTab = () => (
  <div className="space-y-4">
    <h3 className="text-white font-semibold">Receiving Log</h3>
    <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
            <th className="text-left px-4 py-3">Date</th>
            <th className="text-left px-4 py-3">PO #</th>
            <th className="text-left px-4 py-3 hidden md:table-cell">Supplier</th>
            <th className="text-left px-4 py-3 hidden lg:table-cell">Products</th>
            <th className="text-center px-3 py-3">Qty</th>
            <th className="text-left px-4 py-3 hidden md:table-cell">Received By</th>
            <th className="text-left px-4 py-3 hidden lg:table-cell">Destination</th>
            <th className="text-left px-4 py-3 hidden xl:table-cell">Notes</th>
          </tr>
        </thead>
        <tbody>
          {receivingLog.map((entry, idx) => (
            <tr key={entry.id} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
              <td className="px-4 py-3 text-gray-300">{entry.date}</td>
              <td className="px-4 py-3 text-white font-medium">{entry.poNumber}</td>
              <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{entry.supplierName}</td>
              <td className="px-4 py-3 text-gray-400 hidden lg:table-cell max-w-[200px] truncate">{entry.products}</td>
              <td className="px-3 py-3 text-center text-white font-semibold tabular-nums">{entry.qtyReceived}</td>
              <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{entry.receivedBy}</td>
              <td className="px-4 py-3 hidden lg:table-cell">
                <span className="bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                  {entry.destination}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-500 text-xs hidden xl:table-cell max-w-[180px] truncate">{entry.notes || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ReceivingLogTab;
