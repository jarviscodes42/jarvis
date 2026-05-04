import { useState, useEffect } from "react";
import { Search, Save, GraduationCap, BookOpen, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface StudentMark {
  id: string;
  name: string;
  internal: number | string;
  external: number | string;
}

const STORAGE_KEY = "eduverse_marks_v1";

const defaultMarks: Record<string, StudentMark[]> = {
  "Data Structures": [
    { id: "CS2201", name: "Aarav Sharma", internal: 28, external: 62 },
    { id: "CS2205", name: "Priya K.", internal: 25, external: 58 },
    { id: "CS2208", name: "Rohan M.", internal: 22, external: 55 },
    { id: "CS2212", name: "Ishita R.", internal: 29, external: 65 },
  ],
  "Operating Systems": [
    { id: "CS2201", name: "Aarav Sharma", internal: 24, external: 55 },
    { id: "CS2205", name: "Priya K.", internal: 22, external: 50 },
  ],
  "DBMS": [
    { id: "CS2201", name: "Aarav Sharma", internal: 29, external: 65 },
  ],
  "AI/ML": [
    { id: "CS2201", name: "Aarav Sharma", internal: 20, external: 45 },
  ],
};

export default function FacultyMarks() {
  const [subject, setSubject] = useState("Data Structures");
  const [allMarks, setAllMarks] = useState<Record<string, StudentMark[]>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultMarks;
  });
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  const students = allMarks[subject] || [];

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdate = (id: string, field: "internal" | "external", value: string) => {
    if (value === "") {
      const updated = { ...allMarks, [subject]: students.map(s => s.id === id ? { ...s, [field]: "" } : s) };
      setAllMarks(updated);
      return;
    }

    const numVal = parseInt(value);
    const limit = field === "internal" ? 30 : 70;

    if (isNaN(numVal)) return;
    if (numVal > limit) {
      toast.error(`Value exceeds limit`, { description: `Maximum ${field} marks is ${limit}` });
      return;
    }
    
    const updated = { ...allMarks, [subject]: students.map(s => s.id === id ? { ...s, [field]: numVal } : s) };
    setAllMarks(updated);
  };

  const handleSave = () => {
    setSaving(true);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allMarks));
    setTimeout(() => {
      setSaving(false);
      toast.success("Marks saved successfully", { 
        description: `Updated records for ${subject} have been synced across the platform.` 
      });
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Grade Entry</h1>
          <p className="text-muted-foreground mt-1">Enter internal and external assessment scores</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger className="w-[200px] glass">
              <SelectValue placeholder="Select Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Data Structures">Data Structures</SelectItem>
              <SelectItem value="Operating Systems">Operating Systems</SelectItem>
              <SelectItem value="DBMS">DBMS</SelectItem>
              <SelectItem value="AI/ML">AI/ML</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleSave} disabled={saving} className="gradient-primary border-0 shadow-glow gap-2">
            {saving ? <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="h-4 w-4" />}
            Save Grades
          </Button>
        </div>
      </div>

      <div className="glass-card p-2 flex items-center gap-2 group focus-within:ring-2 ring-primary/20 transition-all">
        <Search className="h-4 w-4 text-muted-foreground ml-3 group-focus-within:text-primary" />
        <Input 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          placeholder="Search student by name or university ID..." 
          className="border-0 bg-transparent focus-visible:ring-0" 
        />
      </div>

      <div className="glass-card overflow-hidden border border-glass-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 text-left border-b border-glass-border">
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Student Info</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px] text-center">Internal (Max 30)</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px] text-center">External (Max 70)</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px] text-center">Total</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px] text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-glass-border">
              {filteredStudents.map((s) => {
                const total = (Number(s.internal) || 0) + (Number(s.external) || 0);
                return (
                  <tr key={s.id} className="group hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center font-bold text-xs shadow-soft group-hover:scale-105 transition-transform">
                          {s.name[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">{s.name}</span>
                          <code className="text-[10px] text-muted-foreground font-mono">{s.id}</code>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <Input 
                        type="number" 
                        value={s.internal} 
                        onChange={(e) => handleUpdate(s.id, "internal", e.target.value)}
                        className="w-20 mx-auto bg-muted/20 border-glass-border text-center font-bold focus:ring-primary h-9"
                      />
                    </td>
                    <td className="p-4 text-center">
                      <Input 
                        type="number" 
                        value={s.external} 
                        onChange={(e) => handleUpdate(s.id, "external", e.target.value)}
                        className="w-20 mx-auto bg-muted/20 border-glass-border text-center font-bold focus:ring-primary h-9"
                      />
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm font-bold text-primary">{total}</span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1 text-success font-medium text-xs">
                        <CheckCircle className="h-3 w-3" /> Ready
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
        <AlertCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
        <div>
          <h4 className="text-sm font-semibold text-primary">Live Update System</h4>
          <p className="text-xs text-muted-foreground leading-relaxed mt-1">
            Saving marks here will immediately update the academic records for students. They can view their real-time GPA and subject grades in their own panel.
          </p>
        </div>
      </div>
    </div>
  );
}
