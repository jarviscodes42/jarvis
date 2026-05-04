import { useState } from "react";
import { studentRoster } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Check, X, Save, Users } from "lucide-react";
import { toast } from "sonner";

export default function FacultyAttendance() {
  const [roster, setRoster] = useState(studentRoster);
  const present = roster.filter((s) => s.present).length;

  const toggle = (id: number) => setRoster((r) => r.map((s) => (s.id === id ? { ...s, present: !s.present } : s)));
  const markAll = (val: boolean) => setRoster((r) => r.map((s) => ({ ...s, present: val })));
  const save = () => toast.success("Attendance saved", { description: `${present}/${roster.length} marked present` });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Mark attendance</h1>
          <p className="text-muted-foreground mt-1">Data Structures · CSE-3A · {new Date().toLocaleDateString()}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => markAll(true)}><Check className="h-4 w-4 mr-1" />All present</Button>
          <Button variant="outline" onClick={() => markAll(false)}><X className="h-4 w-4 mr-1" />Reset</Button>
          <Button onClick={save} className="gradient-primary border-0 shadow-glow"><Save className="h-4 w-4 mr-2" />Save</Button>
        </div>
      </div>

      <div className="glass-card p-5 flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <Users className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <div className="text-2xl font-bold">{present}<span className="text-muted-foreground text-base font-normal">/{roster.length} present</span></div>
          <div className="text-sm text-muted-foreground">{Math.round((present / roster.length) * 100)}% attendance</div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {roster.map((s) => (
          <button
            key={s.id}
            onClick={() => toggle(s.id)}
            className={`glass-card p-4 flex items-center gap-3 transition-all ${s.present ? "ring-2 ring-primary shadow-glow" : "opacity-70 hover:opacity-100"}`}
          >
            <div className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold text-sm ${s.present ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {s.name[0]}
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-medium truncate">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.roll}</p>
            </div>
            {s.present ? <Check className="h-5 w-5 text-[hsl(var(--success))]" /> : <X className="h-5 w-5 text-muted-foreground" />}
          </button>
        ))}
      </div>
    </div>
  );
}
