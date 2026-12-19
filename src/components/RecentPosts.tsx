import { MoreHorizontal, Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { posts } from "@/lib/sample-data";
import type { PostStatus } from "@/types";

const statusStyles: Record<PostStatus, string> = {
  published: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  review: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  draft: "bg-muted text-muted-foreground",
};

const statusLabels: Record<PostStatus, string> = {
  published: "Published",
  review: "In review",
  draft: "Draft",
};

type RecentPostsProps = {
  onNewPost: () => void;
};

export default function RecentPosts({ onNewPost }: RecentPostsProps) {
  return (
    <Card className="min-w-0 gap-4">
      <CardHeader>
        <CardTitle className="text-base">Recent posts</CardTitle>
        <CardDescription>Latest content changes across the workspace.</CardDescription>
        <CardAction>
          <Button size="sm" onClick={onNewPost}>
            <Plus className="size-4" />
            New post
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="min-w-0 px-0">
        <div className="overflow-x-auto">
          <Table className="min-w-[560px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="w-10 pr-6">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="max-w-[240px] truncate pl-6 font-medium">{post.title}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{post.author}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusStyles[post.status]}>
                      {statusLabels[post.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{post.updatedAt}</TableCell>
                  <TableCell className="pr-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${post.title}`}>
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => toast.info(`Editing “${post.title}” (demo)`)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => toast.success("Post duplicated (demo)")}>
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => toast.warning(`“${post.title}” moved to trash (demo)`)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
