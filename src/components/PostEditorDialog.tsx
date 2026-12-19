import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type PostEditorDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function PostEditorDialog({ open, onOpenChange }: PostEditorDialogProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = title.trim() || "Untitled post";
    toast.success(`Saved “${name}” as a draft (demo)`);
    setTitle("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>New post</DialogTitle>
            <DialogDescription>Create a draft. Content is stored locally in this demo.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor="post-title">Title</Label>
            <Input
              id="post-title"
              placeholder="e.g. Release notes for v0.2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              autoFocus
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="post-slug">Slug</Label>
            <Input id="post-slug" placeholder="release-notes-v0-2" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="post-excerpt">Excerpt</Label>
            <Textarea id="post-excerpt" rows={3} placeholder="Short summary shown in lists…" />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Save draft</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
