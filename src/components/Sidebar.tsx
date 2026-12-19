import {
  ChevronDown,
  FileText,
  Files,
  Image as ImageIcon,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Sparkles,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { PageKey } from "@/types";

type NavItem = {
  key: PageKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
};

const groups: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [{ key: "overview", label: "Overview", icon: LayoutDashboard }],
  },
  {
    label: "Content",
    items: [
      { key: "posts", label: "Posts", icon: FileText, badge: "6" },
      { key: "pages", label: "Pages", icon: Files },
      { key: "media", label: "Media", icon: ImageIcon },
    ],
  },
  {
    label: "Community",
    items: [{ key: "comments", label: "Comments", icon: MessageSquare, badge: "2" }],
  },
];

type SidebarProps = {
  active: PageKey;
  onNavigate: (page: PageKey) => void;
  onOpenSettings: () => void;
  className?: string;
};

export default function Sidebar({ active, onNavigate, onOpenSettings, className }: SidebarProps) {
  return (
    <aside className={cn("flex w-60 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground", className)}>
      <div className="flex items-center gap-2 p-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <Sparkles className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">TM Studio</p>
          <p className="truncate text-xs text-muted-foreground">Starter workspace</p>
        </div>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
      </div>

      <Separator className="bg-sidebar-border" />

      <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto p-2">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="px-2 pb-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.key;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => onNavigate(item.key)}
                      className={cn(
                        "flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                        isActive
                          ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      )}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span className="rounded-full bg-sidebar-primary/15 px-1.5 text-[11px] font-medium text-sidebar-primary">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <Separator className="bg-sidebar-border" />

      <div className="space-y-1 p-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={onOpenSettings}
        >
          <Settings className="size-4" />
          Settings
        </Button>
        <div className="flex items-center gap-2 rounded-md px-2 py-1.5">
          <Avatar className="size-7">
            <AvatarFallback className="bg-sidebar-primary/15 text-[11px] font-semibold text-sidebar-primary">
              MT
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">Minh Tran</p>
            <p className="truncate text-[11px] text-muted-foreground">Editor</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
