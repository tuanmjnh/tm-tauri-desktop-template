import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import type { Theme } from "@/types";

type SettingsSheetProps = {
  open: boolean;
  theme: Theme;
  onOpenChange: (open: boolean) => void;
  onToggleTheme: () => void;
};

export default function SettingsSheet({ open, theme, onOpenChange, onToggleTheme }: SettingsSheetProps) {
  const [notifications, setNotifications] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Appearance, notifications and storage policy.</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 px-4">
          <section className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Appearance</p>
            <div className="flex items-center justify-between gap-4 py-2">
              <div>
                <Label htmlFor="theme-switch">Dark theme</Label>
                <p className="text-xs text-muted-foreground">Use the dark color palette.</p>
              </div>
              <Switch
                id="theme-switch"
                checked={theme === "dark"}
                onCheckedChange={onToggleTheme}
              />
            </div>
            <div className="flex items-center justify-between gap-4 py-2">
              <div>
                <Label htmlFor="compact-switch">Compact density</Label>
                <p className="text-xs text-muted-foreground">Tighter spacing in lists (demo).</p>
              </div>
              <Switch id="compact-switch" checked={compact} onCheckedChange={setCompact} />
            </div>
          </section>

          <Separator />

          <section className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase">Notifications</p>
            <div className="flex items-center justify-between gap-4 py-2">
              <div>
                <Label htmlFor="notify-switch">Publish alerts</Label>
                <p className="text-xs text-muted-foreground">Show a toast after a publish job completes.</p>
              </div>
              <Switch id="notify-switch" checked={notifications} onCheckedChange={setNotifications} />
            </div>
          </section>

          <Separator />

          <section className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase">Storage policy</p>
            <p className="text-sm text-muted-foreground">
              Cache, temporary files, logs, downloads and user data stay in separate paths managed by
              the Rust backend.
            </p>
          </section>
        </div>

        <SheetFooter>
          <Button className="w-full" onClick={() => onOpenChange(false)}>
            Done
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
