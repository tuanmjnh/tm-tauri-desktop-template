import { useEffect, useState } from "react";
import { MessageSquare, Files } from "lucide-react";
import Titlebar from "@/components/Titlebar";
import Sidebar from "@/components/Sidebar";
import AppHeader from "@/components/AppHeader";
import StatsCards from "@/components/StatsCards";
import RecentPosts from "@/components/RecentPosts";
import ContentQueue from "@/components/ContentQueue";
import QuickActions from "@/components/QuickActions";
import MediaGrid from "@/components/MediaGrid";
import EmptyState from "@/components/EmptyState";
import PostEditorDialog from "@/components/PostEditorDialog";
import SettingsSheet from "@/components/SettingsSheet";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { PageKey, Theme } from "@/types";

const pageTitles: Record<PageKey, string> = {
  overview: "Overview",
  posts: "Posts",
  pages: "Pages",
  media: "Media library",
  comments: "Comments",
};

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [page, setPage] = useState<PageKey>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex h-full min-h-0 flex-col overflow-hidden bg-background text-foreground">
        <Titlebar />

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <Sidebar
            active={page}
            onNavigate={setPage}
            onOpenSettings={() => setSettingsOpen(true)}
            className="hidden md:flex"
          />

          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            <AppHeader
              title={pageTitles[page]}
              theme={theme}
              onOpenMobileNav={() => setMobileNavOpen(true)}
              onToggleTheme={toggleTheme}
              onOpenSettings={() => setSettingsOpen(true)}
            />

            <main className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-gutter:stable]">
              <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-6 lg:p-8">
                {page === "overview" && (
                  <>
                    <StatsCards />
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                      <div className="min-w-0 lg:col-span-2">
                        <RecentPosts onNewPost={() => setEditorOpen(true)} />
                      </div>
                      <div className="min-w-0 space-y-4">
                        <ContentQueue />
                        <QuickActions
                          onNewPost={() => setEditorOpen(true)}
                          onOpenSettings={() => setSettingsOpen(true)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {page === "posts" && <RecentPosts onNewPost={() => setEditorOpen(true)} />}

                {page === "media" && <MediaGrid />}

                {page === "pages" && (
                  <EmptyState
                    icon={Files}
                    title="No pages yet"
                    description="Create static pages such as About, Contact or Privacy. This view is a placeholder in the starter."
                  />
                )}

                {page === "comments" && (
                  <EmptyState
                    icon={MessageSquare}
                    title="Comments are under review"
                    description="Moderation tools belong here. This view is a placeholder in the starter."
                  />
                )}
              </div>
            </main>
          </div>
        </div>

        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetContent side="left" showCloseButton={false} className="w-64 max-w-[85vw] gap-0 p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SheetDescription className="sr-only">Workspace navigation</SheetDescription>
            <Sidebar
              active={page}
              onNavigate={(next) => {
                setPage(next);
                setMobileNavOpen(false);
              }}
              onOpenSettings={() => {
                setMobileNavOpen(false);
                setSettingsOpen(true);
              }}
              className="w-full border-r-0"
            />
          </SheetContent>
        </Sheet>

        <PostEditorDialog open={editorOpen} onOpenChange={setEditorOpen} />

        <SettingsSheet
          open={settingsOpen}
          theme={theme}
          onOpenChange={setSettingsOpen}
          onToggleTheme={toggleTheme}
        />

        <Toaster theme={theme} position="bottom-right" />
      </div>
    </TooltipProvider>
  );
}
