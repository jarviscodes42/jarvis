import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Sparkles, CalendarRange, ClipboardCheck, Users, BarChart3, GraduationCap, FileText, LogOut, Moon, Sun } from "lucide-react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar } from "@/components/ui/sidebar";
import { useRole } from "@/context/RoleContext";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";

const studentNav = [
  { title: "Dashboard", url: "/student", icon: LayoutDashboard },
  { title: "Marks", url: "/student/marks", icon: BarChart3 },
  { title: "AI Assistant", url: "/ai-assistant", icon: Sparkles },
  { title: "Timetable", url: "/timetable", icon: CalendarRange },
];
const facultyNav = [
  { title: "Dashboard", url: "/faculty", icon: LayoutDashboard },
  { title: "Attendance", url: "/faculty/attendance", icon: ClipboardCheck },
  { title: "Marks Entry", url: "/faculty/marks", icon: FileText },
  { title: "Leave", url: "/faculty/leave", icon: FileText },
  { title: "Materials", url: "/faculty/materials", icon: GraduationCap },
  { title: "Timetable", url: "/timetable", icon: CalendarRange },
];
const adminNav = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Timetable Generator", url: "/timetable", icon: CalendarRange },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();
  const { role, setRole } = useRole();
  const { theme, toggle } = useTheme();

  const items = role === "student" ? studentNav : role === "faculty" ? facultyNav : adminNav;
  const isActive = (path: string) => pathname === path;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow shrink-0">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm gradient-text">EduVerse</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground capitalize">{role}</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} className="data-[active=true]:gradient-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-glow">
                    <NavLink to={item.url}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-2 gap-1">
        <Button variant="ghost" size="sm" onClick={toggle} className="justify-start">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {!collapsed && <span className="ml-2">{theme === "dark" ? "Light" : "Dark"} mode</span>}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setRole(null)} className="justify-start text-muted-foreground">
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Switch role</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
