import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { forums, threads, type Forum, type Thread } from '@/lib/data';
import Link from 'next/link';

function ForumCard({ forum }: { forum: Forum }) {
  return (
    <Card className="hover:border-primary/80 transition-colors">
        <CardHeader>
            <CardTitle className="text-lg">
                <Link href="#" className="hover:underline">{forum.title}</Link>
            </CardTitle>
            <CardDescription>{forum.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-between text-sm text-muted-foreground">
            <div>
                <p className="font-semibold">{forum.threadCount}</p>
                <p>Threads</p>
            </div>
            <div>
                <p className="font-semibold">{forum.postCount}</p>
                <p>Posts</p>
            </div>
        </CardContent>
    </Card>
  );
}

export default function ForumsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Discussion Forums</CardTitle>
          <CardDescription>
            Connect with peers, discuss course material, and collaborate on projects.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
            {forums.map(forum => <ForumCard key={forum.id} forum={forum} />)}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Sample Forum: General Discussion</CardTitle>
            <CardDescription>A preview of threads in a forum.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Topic</TableHead>
                        <TableHead className="hidden sm:table-cell">Author</TableHead>
                        <TableHead className="text-center hidden sm:table-cell">Replies</TableHead>
                        <TableHead className="text-right">Last Post</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {threads.map((thread: Thread) => (
                        <TableRow key={thread.id}>
                            <TableCell>
                                <Link href="#" className="font-medium hover:underline">{thread.title}</Link>
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">{thread.author}</TableCell>
                            <TableCell className="text-center hidden sm:table-cell">{thread.replies}</TableCell>
                            <TableCell className="text-right">{thread.lastPost}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
