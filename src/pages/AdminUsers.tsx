import { useState } from "react";
import { Search, Shield, GraduationCap, BookUser, MoreHorizontal, UserPlus, Edit2, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

const initialUsers = [
  { name: "Aarav Sharma", role: "Student", dept: "CSE", id: "CS2201" },
  { name: "Dr. Sharma", role: "Faculty", dept: "CSE", id: "F1023" },
  { name: "Priya K.", role: "Student", dept: "ECE", id: "EC2204" },
  { name: "Prof. Iyer", role: "Faculty", dept: "ECE", id: "F1031" },
  { name: "Rohan M.", role: "Student", dept: "ME", id: "ME2208" },
  { name: "Dr. Khan", role: "Faculty", dept: "CSE", id: "F1045" },
  { name: "Jarvis", role: "Admin", dept: "—", id: "A001" },
  { name: "Ishita R.", role: "Student", dept: "CSE", id: "CS2215" },
];

const roleIcon = { Student: GraduationCap, Faculty: BookUser, Admin: Shield } as const;

export default function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [q, setQ] = useState("");
  
  const filtered = users.filter((u) => 
    u.name.toLowerCase().includes(q.toLowerCase()) || 
    u.id.toLowerCase().includes(q.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    toast.success(`Deleted ${id}`, { description: "User has been removed from the system." });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground mt-1 text-sm">Oversee and manage campus-wide user accounts</p>
        </div>
        <Button className="gradient-primary border-0 shadow-glow gap-2 w-fit hover:scale-105 transition-transform">
          <UserPlus className="h-4 w-4" /> Add New User
        </Button>
      </div>

      <div className="glass-card p-2 flex items-center gap-2 group focus-within:ring-2 ring-primary/20 transition-all">
        <Search className="h-4 w-4 text-muted-foreground ml-3 group-focus-within:text-primary transition-colors" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter by name, department, or university ID..."
          className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/60"
        />
      </div>

      <div className="glass-card overflow-hidden border border-glass-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 text-left border-b border-glass-border">
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">User Profile</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Role Status</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Department</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">University ID</th>
                <th className="p-4 font-semibold text-muted-foreground uppercase tracking-wider text-[10px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-glass-border">
              {filtered.map((u) => {
                const Icon = roleIcon[u.role as keyof typeof roleIcon];
                return (
                  <tr key={u.id} className="group hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center font-bold text-xs shadow-soft group-hover:scale-110 transition-transform">
                          {u.name[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">{u.name}</span>
                          <span className="text-[10px] text-muted-foreground">{u.name.toLowerCase().replace(' ', '.')}@eduverse.ac.in</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${u.role === 'Admin' ? 'bg-accent/10 text-accent' :
                        u.role === 'Faculty' ? 'bg-primary/10 text-primary' :
                          'bg-blue-500/10 text-blue-500'
                        }`}>
                        <Icon className="h-3 w-3" /> {u.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-muted-foreground font-medium">{u.dept}</span>
                    </td>
                    <td className="p-4">
                      <code className="text-xs font-mono bg-muted/60 px-2 py-0.5 rounded border border-glass-border text-foreground/80">{u.id}</code>
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="hover:bg-muted h-8 w-8 rounded-lg">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="glass border-glass-border animate-scale-in">
                          <DropdownMenuItem className="gap-2 cursor-pointer">
                            <Edit2 className="h-3.5 w-3.5" /> Edit Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="gap-2 cursor-pointer text-destructive focus:text-destructive"
                            onClick={() => handleDelete(u.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Remove User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 opacity-20" />
                      <p>No users found matching "{q}"</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
