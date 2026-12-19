import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const jobs = [
  { id: 1, title: "Newsletter digest", channel: "Email", value: 72 },
  { id: 2, title: "Social carousel", channel: "Social", value: 45 },
  { id: 3, title: "Product changelog", channel: "Web", value: 18 },
];

export default function ContentQueue() {
  const [values, setValues] = useState<Record<number, number>>(() =>
    Object.fromEntries(jobs.map((job) => [job.id, job.value])),
  );

  const advance = () => {
    setValues((current) => {
      const next: Record<number, number> = {};
      for (const job of jobs) {
        next[job.id] = Math.min(100, (current[job.id] ?? 0) + 10);
      }
      return next;
    });
  };

  const reset = () => {
    setValues(Object.fromEntries(jobs.map((job) => [job.id, job.value])));
    toast.info("Queue progress reset");
  };

  return (
    <Card className="min-w-0 gap-4">
      <CardHeader>
        <CardTitle className="text-base">Publishing queue</CardTitle>
        <CardDescription>Demo progress only. Real jobs run in a Rust task service.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {jobs.map((job) => {
          const value = values[job.id] ?? 0;
          return (
            <div key={job.id} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="min-w-0 flex-1 truncate text-sm font-medium">{job.title}</p>
                <Badge variant="outline" className="shrink-0 text-[11px]">
                  {job.channel}
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={value} className="h-1.5 flex-1" />
                <span className="w-9 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                  {value}%
                </span>
              </div>
            </div>
          );
        })}
      </CardContent>
      <CardFooter className="flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={advance}>
          <RefreshCw className="size-4" />
          Advance demo
        </Button>
        <Button size="sm" variant="ghost" onClick={reset}>
          Reset
        </Button>
      </CardFooter>
    </Card>
  );
}
