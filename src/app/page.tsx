import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  Newspaper,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { news, events } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const upcomingEvents = events.slice(0, 3);
  const latestNews = news.slice(0, 2);

  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <section className="rounded-lg border bg-card text-card-foreground shadow-sm p-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Welcome to Campus Hub
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Your one-stop portal for university life. Access courses, events,
              news, and more. Stay connected and organized.
            </p>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Button asChild>
                <Link href="/courses">
                  Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="hidden items-center justify-center lg:flex">
             <Activity className="h-48 w-48 text-primary/20" />
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>
              Don&apos;t miss out on what&apos;s happening around campus.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Calendar className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/calendar">View</Link>
                </Button>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/calendar">
                View Full Calendar
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="justify-start gap-2" asChild>
                <Link href="/courses">
                  <BookOpen />
                  Courses
                </Link>
              </Button>
              <Button variant="outline" className="justify-start gap-2" asChild>
                <Link href="/directory">
                  <Users />
                  Directory
                </Link>
              </Button>
              <Button variant="outline" className="justify-start gap-2" asChild>
                <Link href="/news">
                  <Newspaper />
                  News
                </Link>
              </Button>
              <Button variant="outline" className="justify-start gap-2" asChild>
                <Link href="/grades">
                  <Activity />
                  Grades
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-4">
              <CardTitle>Latest News</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {latestNews.map((article) => (
                <Link
                  href="/news"
                  key={article.id}
                  className="group rounded-md p-2 hover:bg-accent/50"
                >
                  <p className="font-semibold group-hover:text-accent-foreground">
                    {article.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(article.date).toLocaleDateString()}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
