import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Role } from "@/lib/mockData";

type Ctx = { role: Role | null; setRole: (r: Role | null) => void };
const RoleContext = createContext<Ctx | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role | null>(() => (localStorage.getItem("eduverse_role") as Role) || null);
  useEffect(() => {
    if (role) localStorage.setItem("eduverse_role", role);
    else localStorage.removeItem("eduverse_role");
  }, [role]);
  return <RoleContext.Provider value={{ role, setRole: setRoleState }}>{children}</RoleContext.Provider>;
}

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
};
