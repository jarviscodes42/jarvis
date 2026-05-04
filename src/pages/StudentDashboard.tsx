import { StatCard } from "@/components/StatCard";
import { subjects, todaySchedule } from "@/lib/mockData";
import { Activity, BookOpen, Clock, TrendingUp, AlertTriangle, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const totalAttended = subjects.reduce((s, x) => s + x.attended, 0);
  const totalClasses = subjects.reduce((s, x) => s + x.total, 0);
  const overall = Math.round((totalAttended / totalClasses) * 100);
  const lowSubjects = subjects.filter((s) => (s.attended / s.total) * 100 < 75);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold">Hello, Aarav 👋</h1>
        <p className="text-muted-foreground mt-1">Here's your academic snapshot for today.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Overall attendance" value={`${overall}%`} trend="+2.4%" icon={Activity} accent="primary" />
        <StatCard label="Classes today" value={todaySchedule.length} icon={Clock} accent="accent" />
        <StatCard label="Subjects" value={subjects.length} icon={BookOpen} accent="success" />
        <StatCard label="Low attendance" value={lowSubjects.length} icon={AlertTriangle} accent="warning" />
      </div>

      {lowSubjects.length > 0 && (
        <div className="glass-card p-5 border-l-4 border-l-[hsl(var(--warning))] flex items-start gap-3 animate-slide-in-right">
          <AlertTriangle className="h-5 w-5 text-[hsl(var(--warning))] mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Attention needed</p>
            <p className="text-sm text-muted-foreground">
              Your attendance is below 75% in: <span className="font-medium text-foreground">{lowSubjects.map((s) => s.name).join(", ")}</span>
            </p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold">Subject-wise attendance</h2>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="space-y-5">
            {subjects.map((s) => {
              const pct = Math.round((s.attended / s.total) * 100);
              return (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">{s.name}</span>
                    <span className={pct < 75 ? "text-[hsl(var(--warning))] font-semibold" : "text-muted-foreground"}>
                      {s.attended}/{s.total} • {pct}%
                    </span>
                  </div>
                  <Progress value={pct} className="h-2" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <Link to="/ai-assistant" className="block glass-card p-6 glow-hover bg-gradient-primary text-primary-foreground relative overflow-hidden group">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
            <Sparkles className="h-7 w-7 mb-3" />
            <h3 className="text-xl font-bold mb-1">Ask AI Tutor</h3>
            <p className="text-sm text-primary-foreground/80">Voice or text. Summaries, explanations, quizzes.</p>
            <span className="inline-block mt-4 text-sm font-medium">Open assistant →</span>
          </Link>

          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Today's schedule</h3>
            <div className="space-y-3">
              {todaySchedule.map((c) => (
                <div key={c.time} className="flex items-center gap-3 text-sm">
                  <span className="text-xs font-mono text-muted-foreground w-12">{c.time}</span>
                  <div className={`h-2 w-2 rounded-full ${c.status === "ongoing" ? "bg-accent animate-pulse-glow" : c.status === "done" ? "bg-[hsl(var(--success))]" : "bg-muted-foreground/30"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{c.subject}</p>
                    <p className="text-xs text-muted-foreground">{c.room}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
