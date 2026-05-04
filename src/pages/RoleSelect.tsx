import { useNavigate } from "react-router-dom";
import { GraduationCap, BookUser, ShieldCheck, Sparkles } from "lucide-react";
import { useRole } from "@/context/RoleContext";
import type { Role } from "@/lib/mockData";

const roles: { id: Role; label: string; desc: string; icon: any; route: string }[] = [
  { id: "student", label: "Student", desc: "Track attendance & study with AI", icon: GraduationCap, route: "/student" },
  { id: "faculty", label: "Faculty", desc: "Mark attendance, manage classes", icon: BookUser, route: "/faculty" },
  { id: "admin", label: "Admin", desc: "Analytics & system insights", icon: ShieldCheck, route: "/admin" },
];

export default function RoleSelect() {
  const nav = useNavigate();
  const { setRole } = useRole();
  const choose = (r: Role, route: string) => { setRole(r); nav(route); };

  return (
    <div className="min-h-screen hero-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">AI-Powered College Management</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Welcome to <span className="gradient-text">EduVerse</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            A smarter campus experience — attendance, schedules, and a personal AI tutor in one beautiful dashboard.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((r, i) => (
            <button
              key={r.id}
              onClick={() => choose(r.id, r.route)}
              className="glass-card p-8 text-left glow-hover animate-scale-in group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center mb-5 shadow-glow group-hover:scale-110 transition-transform">
                <r.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{r.label}</h3>
              <p className="text-sm text-muted-foreground mb-4">{r.desc}</p>
              <span className="text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Continue →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
