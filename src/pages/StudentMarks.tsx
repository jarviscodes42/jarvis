import { useState, useEffect } from "react";
import { StatCard } from "@/components/StatCard";
import { GraduationCap, BookOpen, Trophy, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const performanceData = [
  { semester: "Sem 1", gpa: 8.5 },
  { semester: "Sem 2", gpa: 8.8 },
  { semester: "Sem 3", gpa: 9.0 },
  { semester: "Sem 4", gpa: 9.2 },
];

const STORAGE_KEY = "eduverse_marks_v1";

interface StudentMark {
  id: string;
  name: string;
  internal: number | string;
  external: number | string;
}

const getGrade = (total: number) => {
  if (total >= 90) return "O";
  if (total >= 80) return "A+";
  if (total >= 70) return "A";
  if (total >= 60) return "B+";
  if (total >= 50) return "B";
  return "F";
};

export default function StudentMarks() {
  const [marks, setMarks] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data: Record<string, StudentMark[]> = JSON.parse(saved);
      const studentName = "Aarav Sharma"; // Mock current user
      
      const academicRecords = Object.entries(data).map(([subj, students]) => {
        const record = students.find(s => s.name === studentName);
        if (!record) return null;
        const internal = Number(record.internal) || 0;
        const external = Number(record.external) || 0;
        const total = internal + external;
        return {
          subject: subj,
          code: subj.substring(0, 2).toUpperCase() + Math.floor(Math.random() * 900 + 100),
          internal,
          external,
          total,
          grade: getGrade(total)
        };
      }).filter(Boolean);
      
      setMarks(academicRecords);
    }
  }, []);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Academic Performance</h1>
        <p className="text-muted-foreground mt-1">Track your grades and semester progress</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Current CGPA" value="9.12" icon={Trophy} accent="primary" />
        <StatCard label="Credits Earned" value="84" icon={BookOpen} accent="accent" />
        <StatCard label="Rank in Class" value="#4" icon={TrendingUp} accent="success" />
        <StatCard label="Attendance" value="92%" icon={GraduationCap} accent="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="font-bold text-lg mb-6">Subject-wise Grades</h2>
          <div className="overflow-x-auto">
            {marks.length > 0 ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-muted-foreground border-b border-glass-border">
                    <th className="pb-3 font-semibold">Subject</th>
                    <th className="pb-3 font-semibold text-center">Internal (30)</th>
                    <th className="pb-3 font-semibold text-center">External (70)</th>
                    <th className="pb-3 font-semibold text-center">Total (100)</th>
                    <th className="pb-3 font-semibold text-right">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-glass-border">
                  {marks.map((s) => (
                    <tr key={s.subject} className="hover:bg-muted/30 transition-colors">
                      <td className="py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">{s.subject}</span>
                          <span className="text-[10px] text-muted-foreground uppercase">{s.code}</span>
                        </div>
                      </td>
                      <td className="py-4 text-center font-medium">{s.internal}</td>
                      <td className="py-4 text-center font-medium">{s.external}</td>
                      <td className="py-4 text-center font-bold text-primary">{s.total}</td>
                      <td className="py-4 text-right">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${
                          s.grade === 'O' ? 'bg-success/10 text-success' :
                          s.grade === 'A+' ? 'bg-primary/10 text-primary' :
                          'bg-accent/10 text-accent'
                        }`}>
                          {s.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="py-12 text-center text-muted-foreground italic">
                No marks records found. Please wait for faculty to publish grades.
              </div>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="font-bold text-lg mb-6">GPA Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="semester" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis domain={[0, 10]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}
                labelStyle={{ color: "hsl(var(--foreground))", fontWeight: "bold" }}
              />
              <Bar dataKey="gpa" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
