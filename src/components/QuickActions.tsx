import { Bell, HelpCircle, Plus, Settings } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type QuickActionsProps = {
  onNewPost: () => void;
  onOpenSettings: () => void;
};

export default function QuickActions({ onNewPost, onOpenSettings }: QuickActionsProps) {
  return (
    <Card className="min-w-0 gap-4">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">Quick actions</CardTitle>
            <CardDescription>Common tasks and component demos.</CardDescription>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label="About quick actions">
                <HelpCircle className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Shadcn Tooltip + Radix primitives</TooltipContent>
          </Tooltip>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
        <Button variant="outline" className="justify-start" onClick={onNewPost}>
          <Plus className="size-4" />
          Create post
        </Button>
        <Button variant="outline" className="justify-start" onClick={onOpenSettings}>
          <Settings className="size-4" />
          Open settings
        </Button>
        <Button
          variant="outline"
          className="justify-start sm:col-span-2 lg:col-span-1"
          onClick={() => toast.success("Toast component works")}
        >
          <Bell className="size-4" />
          Show toast
        </Button>
      </CardContent>
    </Card>
  );
}
