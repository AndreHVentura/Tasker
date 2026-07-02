import { ReactNode, useState } from "react";
import { WorkspaceHeader } from "./WorkspaceHeader";
import { WorkspaceSidebar } from "./WorkspaceSidebar";
import { cn } from "@/lib/utils";

export function WorkspaceLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <WorkspaceSidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} />
      <div className={cn("min-h-screen transition-all duration-300", collapsed ? "pl-20" : "pl-20 lg:pl-72")}>
        <WorkspaceHeader />
        <main className="mx-auto w-full max-w-7xl px-6 py-6">{children}</main>
      </div>
    </div>
  );
}
