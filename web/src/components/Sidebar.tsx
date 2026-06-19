import { NavLink } from "react-router-dom";
import {
  BookOpen,
  Boxes,
  GitBranch,
  LayoutDashboard,
  Layers,
  Settings,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/environments", label: "Environments", icon: Boxes },
  { to: "/infrastructure", label: "Infrastructure", icon: Layers },
  { to: "/deployments", label: "Deployments", icon: GitBranch },
  { to: "/docs", label: "Documentation", icon: BookOpen },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-espresso text-white/90">
      <div className="border-b border-white/10 px-6 py-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 ring-1 ring-accent/30">
            <span className="font-display text-xl font-semibold text-accent-light">
              Ia
            </span>
          </div>
          <div>
            <p className="font-display text-lg font-semibold leading-tight text-white">
              IaC Platform
            </p>
            <p className="text-xs tracking-wide text-white/50">
              Terraform + Ansible
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white/10 text-white shadow-soft"
                  : "text-white/60 hover:bg-white/5 hover:text-white",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`h-[18px] w-[18px] ${isActive ? "text-accent-light" : "text-white/40 group-hover:text-white/70"}`}
                  strokeWidth={1.75}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-white/40">
            <Settings className="h-3.5 w-3.5" />
            Stack
          </div>
          <p className="text-sm font-medium text-white/90">AWS · us-east-1</p>
          <p className="mt-1 text-xs text-white/50">EC2 + ASG · RDS PostgreSQL</p>
        </div>
      </div>
    </aside>
  );
}
