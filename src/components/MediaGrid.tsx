import { Card, CardContent } from "@/components/ui/card";
import { mediaItems } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

export default function MediaGrid() {
  return (
    <section aria-label="Media library" className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
      {mediaItems.map((item) => (
        <Card key={item.id} className="min-w-0 gap-3 overflow-hidden pt-0 pb-4">
          <div className={cn("flex aspect-video w-full items-center justify-center bg-gradient-to-br text-xs font-medium text-white/90", item.gradient)}>
            {item.type}
          </div>
          <CardContent className="px-4">
            <p className="truncate text-sm font-medium">{item.name}</p>
            <p className="text-xs text-muted-foreground">
              {item.type} · {item.size}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
