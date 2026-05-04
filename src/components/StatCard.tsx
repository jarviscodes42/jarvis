import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string | number;
  trend?: string;
  icon: LucideIcon;
  accent?: "primary" | "success" | "warning" | "accent";
}

export function StatCard({ label, value, trend, icon: Icon, accent = "primary" }: Props) {
  const accentMap = {
    primary: "from-primary to-primary-glow",
    success: "from-[hsl(var(--success))] to-[hsl(150_60%_60%)]",
    warning: "from-[hsl(var(--warning))] to-[hsl(38_95%_70%)]",
    accent: "from-accent to-primary-glow",
  };
  return (
    <div className="glass-card p-6 glow-hover">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("h-11 w-11 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-soft", accentMap[accent])}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        {trend && <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-[hsl(var(--success))] font-medium">{trend}</span>}
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
