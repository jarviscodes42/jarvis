import { StatCard } from "@/components/StatCard";
import { todaySchedule, leaveRequests } from "@/lib/mockData";
import { CalendarCheck, Users, FileText, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function FacultyDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Welcome back, Dr. Sharma</h1>
          <p className="text-muted-foreground mt-1">5 classes today • 124 students total</p>
        </div>
        <Link to="/faculty/attendance"><Button className="gradient-primary border-0 shadow-glow"><ClipboardCheck className="h-4 w-4 mr-2" />Mark attendance</Button></Link>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Classes today" value={todaySchedule.length} icon={CalendarCheck} accent="primary" />
        <StatCard label="Total students" value={124} icon={Users} accent="accent" />
        <StatCard label="Avg. attendance" value="86%" trend="+3%" icon={ClipboardCheck} accent="success" />
        <StatCard label="Pending leaves" value={leaveRequests.filter(l => l.status === "pending").length} icon={FileText} accent="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Today's classes</h2>
          <div className="divide-y divide-border">
            {todaySchedule.map((c) => (
              <div key={c.time} className="flex items-center gap-4 py-3">
                <div className="text-center">
                  <div className="text-sm font-mono font-semibold">{c.time}</div>
                  <div className="text-[10px] text-muted-foreground uppercase">{c.status}</div>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{c.subject}</p>
                  <p className="text-xs text-muted-foreground">{c.room}</p>
                </div>
                <Link to="/faculty/attendance">
                  <Button size="sm" variant={c.status === "ongoing" ? "default" : "outline"} className={c.status === "ongoing" ? "gradient-primary border-0" : ""}>
                    Mark
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Recent leave</h2>
            <Link to="/faculty/leave" className="text-xs text-primary font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            {leaveRequests.map((l) => (
              <div key={l.id} className="p-3 rounded-xl bg-muted/40">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{l.date}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase ${l.status === "approved" ? "bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]"}`}>
                    {l.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{l.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
