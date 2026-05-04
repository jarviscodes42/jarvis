import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, CalendarRange } from "lucide-react";
import { toast } from "sonner";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const palette = ["hsl(265 85% 58%)", "hsl(280 90% 65%)", "hsl(295 80% 60%)", "hsl(250 80% 60%)", "hsl(310 75% 60%)", "hsl(235 80% 62%)"];

interface Cell { subject: string; faculty: string; color: string; }

function generate(opts: { faculty: string[]; subjects: string[]; start: number; end: number; duration: number }): { slots: string[]; grid: (Cell | null)[][] } {
  const { subjects, faculty, start, end, duration } = opts;
  const slots: string[] = [];
  for (let h = start; h + duration / 60 <= end; h += duration / 60) {
    const s = `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
    const e = `${String(Math.floor(h + duration / 60)).padStart(2, "0")}:${String(Math.round(((h + duration / 60) % 1) * 60)).padStart(2, "0")}`;
    slots.push(`${s}-${e}`);
  }
  const grid: (Cell | null)[][] = [];
  // Conflict-free: per day, no faculty repeats; subjects rotated
  let idx = 0;
  for (let d = 0; d < days.length; d++) {
    const row: (Cell | null)[] = [];
    const usedFaculty = new Set<string>();
    for (let s = 0; s < slots.length; s++) {
      // lunch break
      if (slots[s].startsWith("12:") || slots[s].startsWith("13:")) { row.push(null); continue; }
      let attempts = 0;
      while (attempts < subjects.length) {
        const subj = subjects[(idx + attempts) % subjects.length];
        const fac = faculty[(idx + attempts) % faculty.length];
        if (!usedFaculty.has(fac)) {
          usedFaculty.add(fac);
          row.push({ subject: subj, faculty: fac, color: palette[(idx + attempts) % palette.length] });
          idx++;
          break;
        }
        attempts++;
      }
      if (attempts === subjects.length) row.push(null);
    }
    grid.push(row);
  }
  return { slots, grid };
}

export default function Timetable() {
  const [facultyInput, setFacultyInput] = useState("Dr. Sharma, Prof. Iyer, Dr. Khan, Prof. Reddy, Dr. Mehta");
  const [subjectsInput, setSubjectsInput] = useState("Data Structures, OS, DBMS, AI/ML, Networks, Math");
  const [start, setStart] = useState(9);
  const [end, setEnd] = useState(16);
  const [duration, setDuration] = useState(60);
  const [result, setResult] = useState(() => generate({ faculty: ["Dr. Sharma", "Prof. Iyer", "Dr. Khan", "Prof. Reddy", "Dr. Mehta"], subjects: ["Data Structures", "OS", "DBMS", "AI/ML", "Networks", "Math"], start: 9, end: 16, duration: 60 }));

  const onGenerate = () => {
    const faculty = facultyInput.split(",").map((s) => s.trim()).filter(Boolean);
    const subjects = subjectsInput.split(",").map((s) => s.trim()).filter(Boolean);
    if (faculty.length < 2 || subjects.length < 2) return toast.error("Need at least 2 faculty and 2 subjects");
    setResult(generate({ faculty, subjects, start, end, duration }));
    toast.success("Timetable generated", { description: "Conflict-free schedule ready" });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl gradient-primary flex items-center justify-center shadow-glow">
          <CalendarRange className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Smart Timetable Generator</h1>
          <p className="text-sm text-muted-foreground">Auto-generates a conflict-free weekly schedule</p>
        </div>
      </div>

      <div className="glass-card p-6 grid md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <Label>Faculty (comma separated)</Label>
          <Input value={facultyInput} onChange={(e) => setFacultyInput(e.target.value)} />
        </div>
        <div className="lg:col-span-2">
          <Label>Subjects (comma separated)</Label>
          <Input value={subjectsInput} onChange={(e) => setSubjectsInput(e.target.value)} />
        </div>
        <div className="grid grid-cols-3 gap-2 lg:col-span-1">
          <div><Label className="text-xs">Start</Label><Input type="number" value={start} onChange={(e) => setStart(+e.target.value)} /></div>
          <div><Label className="text-xs">End</Label><Input type="number" value={end} onChange={(e) => setEnd(+e.target.value)} /></div>
          <div><Label className="text-xs">Min</Label><Input type="number" step={30} value={duration} onChange={(e) => setDuration(+e.target.value)} /></div>
        </div>
        <div className="lg:col-span-5">
          <Button onClick={onGenerate} className="gradient-primary border-0 shadow-glow">
            <Sparkles className="h-4 w-4 mr-2" /> Generate timetable
          </Button>
        </div>
      </div>

      <div className="glass-card p-4 overflow-x-auto">
        <table className="w-full min-w-[700px] border-separate border-spacing-2">
          <thead>
            <tr>
              <th className="text-xs text-muted-foreground font-medium p-2"></th>
              {result.slots.map((s) => (
                <th key={s} className="text-xs font-mono text-muted-foreground p-2 text-center">{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((d, di) => (
              <tr key={d}>
                <td className="text-sm font-semibold text-muted-foreground p-2 w-12">{d}</td>
                {result.grid[di].map((cell, ci) => (
                  <td key={ci} className="p-0">
                    {cell ? (
                      <div className="rounded-xl p-3 text-white text-xs h-20 flex flex-col justify-center" style={{ background: `linear-gradient(135deg, ${cell.color}, ${cell.color.replace(')', ' / 0.8)')})` }}>
                        <p className="font-semibold leading-tight">{cell.subject}</p>
                        <p className="opacity-80 mt-1">{cell.faculty}</p>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-muted/40 h-20 flex items-center justify-center text-[10px] text-muted-foreground">Break</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
