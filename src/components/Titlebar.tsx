import { getCurrentWindow } from "@tauri-apps/api/window";
import { Minus, Square, X } from "lucide-react";

export default function Titlebar() {
  const runWindowAction = (action: (win: ReturnType<typeof getCurrentWindow>) => Promise<void>) => {
    try {
      void action(getCurrentWindow()).catch(console.error);
    } catch (error) {
      // Window APIs are unavailable outside the Tauri runtime (for example in a plain browser).
      console.error(error);
    }
  };

  const minimize = () => runWindowAction((win) => win.minimize());
  const maximize = () => runWindowAction((win) => win.toggleMaximize());
  const close = () => runWindowAction((win) => win.close());
  const drag = () => runWindowAction((win) => win.startDragging());

  const controlClass =
    "flex h-full w-11 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";

  return (
    <header className="flex h-10 shrink-0 items-center justify-between border-b bg-card select-none">
      <div
        data-tauri-drag-region
        className="flex h-full min-w-0 flex-1 cursor-default items-center gap-2.5 px-3"
        onMouseDown={(event) => {
          if (event.button === 0) drag();
        }}
        onDoubleClick={maximize}
      >
        <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-primary text-[9px] font-bold text-primary-foreground">
          TM
        </span>
        <span className="truncate text-xs font-medium text-muted-foreground">
          TM Studio — Content workspace
        </span>
      </div>
      <div className="flex h-full shrink-0">
        <button className={controlClass} title="Minimize" aria-label="Minimize" onClick={minimize}>
          <Minus className="size-4" />
        </button>
        <button className={controlClass} title="Maximize / Restore" aria-label="Maximize or restore" onClick={maximize}>
          <Square className="size-3.5" />
        </button>
        <button
          className={`${controlClass} hover:bg-destructive hover:text-destructive-foreground`}
          title="Close"
          aria-label="Close window"
          onClick={close}
        >
          <X className="size-4" />
        </button>
      </div>
    </header>
  );
}
