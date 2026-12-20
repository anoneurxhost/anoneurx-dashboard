import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { leaveApi } from "@/services/api";
import { rowsOf } from "@/services/rows";

interface Leave { _id: string; employeeName: string; type: string; startDate: string; endDate: string; status: string }
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const LeaveCalendar = () => {
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  useEffect(() => {
    leaveApi.getAll({ limit: 200 }).then((r) => setLeaves(rowsOf<Leave>(r).filter((l) => l.status !== "rejected")));
  }, []);

  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const blanks = (month.getDay() + 6) % 7;
  const move = (n: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">{month.toLocaleString("en", { month: "long", year: "numeric" })}</h3>
        <div className="flex gap-1">
          <Button type="button" variant="ghost" size="icon" aria-label="Previous month" onClick={() => move(-1)}><ChevronLeft className="h-4 w-4" /></Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Next month" onClick={() => move(1)}><ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[640px] grid-cols-7 gap-1">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="py-1 text-center text-xs text-gray-300">{d}</div>)}
          {Array.from({ length: blanks }, (_, i) => <div key={`b${i}`} />)}
          {Array.from({ length: days }, (_, i) => {
            const date = iso(new Date(month.getFullYear(), month.getMonth(), i + 1));
            return (
              <div key={date} className={`min-h-[76px] rounded-md border p-1.5 ${date === iso(new Date()) ? "border-blue-400" : "border-white/10"} bg-white/5`}>
                <span className="text-xs text-gray-300">{i + 1}</span>
                {leaves.filter((l) => l.startDate <= date && l.endDate >= date).map((l) => (
                  <p key={l._id} title={`${l.type}, ${l.status}`} className={`mt-1 truncate rounded px-1 text-[11px] ${l.status === "approved" ? "bg-emerald-500/25 text-emerald-100" : "bg-amber-500/25 text-amber-100"}`}>
                    {l.employeeName}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-gray-300">Green is approved. Amber is waiting for approval.</p>
    </div>
  );
};

export default LeaveCalendar;
