import { NavLink } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { path: "/", label: "Social Engine", icon: "⚡", description: "Posts, banners, videos" },
  { path: "/blog", label: "Blog Engine", icon: "📝", description: "Articles & SEO content" },
  { path: "/settings", label: "Settings", icon: "⚙️", description: "API & configuration" },
];

export function NavSidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-card/50 p-4">
      {/* Logo */}
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#4da3e8] text-sm font-bold text-primary-foreground">
          C
        </div>
        <div>
          <p className="text-[13px] font-semibold leading-4">Content Engine</p>
          <p className="text-[10px] text-muted-foreground">Crypto.com Exchange</p>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-all ${
                isActive
                  ? "bg-primary/10 font-medium text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`
            }
          >
            <span className="text-base">{item.icon}</span>
            <div className="min-w-0">
              <p className="truncate leading-4">{item.label}</p>
              <p className="truncate text-[10px] opacity-70">{item.description}</p>
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Status footer */}
      <div className="mt-auto border-t border-border pt-4">
        <div className="flex items-center gap-2 px-2">
          <Badge variant="outline" className="border-success/30 bg-success/10 text-[10px] text-success">
            ● Demo Mode
          </Badge>
        </div>
        <p className="mt-2 px-2 text-[10px] text-muted-foreground">
          v2.0 &middot; Canvas + Bedrock
        </p>
      </div>
    </aside>
  );
}
