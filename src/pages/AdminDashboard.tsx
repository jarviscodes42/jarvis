import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { attendanceTrend, facultyProductivity, aiUsage } from "@/lib/mockData";
import { Users, GraduationCap, Activity, Sparkles, LayoutDashboard, LineChart as LineChartIcon, BarChart3, MessageSquare } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartTooltipStyle = {
  contentStyle: { background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 },
  labelStyle: { color: "hsl(var(--foreground))" },
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Institution Overview</h1>
          <p className="text-muted-foreground mt-1">Real-time performance and usage metrics</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard label="Total students" value="1,248" trend="+12%" icon={GraduationCap} accent="primary" />
        <StatCard label="Faculty members" value={42} icon={Users} accent="accent" />
        <StatCard label="Avg. attendance" value="87%" trend="+3.2%" icon={Activity} accent="success" />
        <StatCard label="AI queries (week)" value="1.2k" trend="+48%" icon={Sparkles} accent="warning" />
      </div>

      <Tabs defaultValue="overview" className="space-y-6" onValueChange={setActiveTab}>
        <div className="flex items-center justify-center lg:justify-start glass-card p-1 rounded-xl w-fit">
          <TabsList className="bg-transparent border-0 gap-1 h-auto">
            <TabsTrigger value="overview" className="data-[state=active]:gradient-primary data-[state=active]:text-white data-[state=active]:shadow-glow px-4 py-2 gap-2 rounded-lg transition-all duration-300">
              <LayoutDashboard className="h-4 w-4" /> <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="attendance" className="data-[state=active]:gradient-primary data-[state=active]:text-white data-[state=active]:shadow-glow px-4 py-2 gap-2 rounded-lg transition-all duration-300">
              <LineChartIcon className="h-4 w-4" /> <span className="hidden sm:inline">Attendance</span>
            </TabsTrigger>
            <TabsTrigger value="ai" className="data-[state=active]:gradient-primary data-[state=active]:text-white data-[state=active]:shadow-glow px-4 py-2 gap-2 rounded-lg transition-all duration-300">
              <MessageSquare className="h-4 w-4" /> <span className="hidden sm:inline">AI Insights</span>
            </TabsTrigger>
            <TabsTrigger value="faculty" className="data-[state=active]:gradient-primary data-[state=active]:text-white data-[state=active]:shadow-glow px-4 py-2 gap-2 rounded-lg transition-all duration-300">
              <BarChart3 className="h-4 w-4" /> <span className="hidden sm:inline">Management</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold text-lg">Weekly Summary</h2>
                  <p className="text-xs text-muted-foreground">General institution performance metrics</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={attendanceTrend}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip {...chartTooltipStyle} />
                  <Area type="monotone" dataKey="attendance" stroke="hsl(var(--primary))" strokeWidth={3} fill="url(#g1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="glass-card p-6">
              <h2 className="font-bold text-lg mb-4">Quick Insights</h2>
              <div className="space-y-4">
                {[
                  { label: "Top Dept", val: "CSE (94%)", icon: GraduationCap, color: "text-primary bg-primary/10" },
                  { label: "Most Active", val: "Dr. Sharma", icon: Users, color: "text-accent bg-accent/10" },
                  { label: "AI Satisfaction", val: "4.8/5", icon: Sparkles, color: "text-warning bg-warning/10" },
                  { label: "Active Nodes", val: "24 Servers", icon: Activity, color: "text-success bg-success/10" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-glass-border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.color}`}>
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-medium">{item.label}</span>
                    </div>
                    <span className="text-xs font-bold">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="glass-card p-6">
            <h2 className="font-bold text-lg mb-1">Attendance Analysis</h2>
            <p className="text-xs text-muted-foreground mb-6">Detailed trend reports over the last semester</p>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip {...chartTooltipStyle} />
                <Area type="step" dataKey="attendance" stroke="hsl(var(--primary))" strokeWidth={3} fill="hsl(var(--primary))" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="ai" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="glass-card p-6">
            <h2 className="font-bold text-lg mb-1">AI Assistant Engagement</h2>
            <p className="text-xs text-muted-foreground mb-6">Daily query distribution and user engagement</p>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={aiUsage}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip {...chartTooltipStyle} />
                <Line type="monotone" dataKey="queries" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ fill: "hsl(var(--accent))", r: 6 }} activeDot={{ r: 8, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="faculty" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="glass-card p-6">
            <h2 className="font-bold text-lg mb-1">Faculty & Resources</h2>
            <p className="text-xs text-muted-foreground mb-6">Comparison between workload and leave frequency</p>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={facultyProductivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip {...chartTooltipStyle} />
                <Bar dataKey="classes" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="leaves" fill="hsl(var(--accent))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
