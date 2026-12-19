import { FileText, Globe, Image as ImageIcon, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total posts", value: "128", trend: "+12% this month", icon: FileText },
  { label: "Media files", value: "342", trend: "+24 this week", icon: ImageIcon },
  { label: "Comments", value: "56", trend: "8 awaiting review", icon: MessageSquare },
  { label: "Published", value: "94", trend: "73% of all posts", icon: Globe },
];

export default function StatsCards() {
  return (
    <section aria-label="Content statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="gap-3 py-5">
            <CardContent className="flex items-start justify-between gap-3 px-5">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
                <p className="mt-1 truncate text-xs text-muted-foreground">{stat.trend}</p>
              </div>
              <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary")}>
                <Icon className="size-4" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
