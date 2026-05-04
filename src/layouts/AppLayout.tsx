import { Navigate, Outlet, useLocation, Link } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useRole } from "@/context/RoleContext";
import { Bell, Search, Settings, LogOut, User, ChevronRight } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function AppLayout() {
  const { role, setRole } = useRole();
  const location = useLocation();
  if (!role) return <Navigate to="/" replace />;

  const pathSegments = location.pathname.split("/").filter(Boolean);
  const pageTitle = pathSegments[pathSegments.length - 1] || "Dashboard";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full hero-bg">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center justify-between px-4 md:px-6 glass border-b border-glass-border sticky top-0 z-40">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground ml-2">
                <span className="capitalize">{role}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="font-medium text-foreground capitalize">{pageTitle}</span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/60 w-72 mx-4 group focus-within:bg-muted transition-all">
              <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input placeholder="Search files, tasks, people..." className="bg-transparent outline-none text-sm flex-1" />
            </div>

            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-xl hover:bg-muted transition group">
                <Bell className="h-5 w-5 group-hover:scale-110 transition-transform" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent animate-pulse-glow" />
              </button>
              
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-none">
                  <div className="h-9 w-9 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm shadow-glow hover:scale-105 transition-transform active:scale-95">
                    {role[0].toUpperCase()}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass border-glass-border animate-scale-in">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-bold">Aarav Sharma</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{role}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-glass-border" />
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <User className="h-4 w-4" /> My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Settings className="h-4 w-4" /> Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-glass-border" />
                  <DropdownMenuItem 
                    className="gap-2 cursor-pointer text-destructive focus:text-destructive"
                    onClick={() => setRole(null)}
                  >
                    <LogOut className="h-4 w-4" /> Switch Role
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8 animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
