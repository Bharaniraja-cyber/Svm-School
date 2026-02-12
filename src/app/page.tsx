import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Trophy,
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
import { news } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');
const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

const features = [
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Experienced Faculty",
    description: "Our teachers are passionate, experienced, and dedicated to student success."
  },
  {
    icon: <FlaskConical className="h-10 w-10 text-primary" />,
    title: "Modern Labs",
    description: "State-of-the-art facilities and labs for hands-on learning experiences."
  },
  {
    icon: <BookOpen className="h-10 w-10 text-primary" />,
    title: "Comprehensive Curriculum",
    description: "A rich and balanced curriculum that fosters intellectual and personal growth."
  },
  {
    icon: <Trophy className="h-10 w-10 text-primary" />,
    title: "Vibrant Student Life",
    description: "A wide range of extracurricular activities, clubs, and sports."
  },
];

export default function Home() {
  const latestNews = news.slice(0, 3);
  const getNewsImage = (imageId: string) => {
    return PlaceHolderImages.find(img => img.id === imageId);
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full">
        {heroImage && 
            <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover" 
                priority
                data-ai-hint={heroImage.imageHint}
            />
        }
        <div className="absolute inset-0 bg-black/50" />
        <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Excellence in Education
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-200">
            Fostering a vibrant community of learners and leaders for a brighter future.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/admissions">Apply Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Choose Vetri Vikaas?</h2>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
              We are dedicated to nurturing well-rounded individuals through academic excellence and holistic development.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardHeader className="items-center">{feature.icon}</CardHeader>
                <CardContent>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-secondary py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About Our School</h2>
              <p className="text-muted-foreground">
                Vetri Vikaas is a premier educational institution committed to delivering a high-quality, comprehensive education. Our mission is to cultivate an environment that promotes academic achievement, critical thinking, and character development. We strive to empower students to reach their full potential and become responsible global citizens.
              </p>
              <Button asChild>
                <Link href="/about">Discover More <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="h-80 w-full overflow-hidden rounded-lg">
                {aboutImage && <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover"
                    data-ai-hint={aboutImage.imageHint}
                />}
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-12 md:py-24">
        <div className="container mx-auto px-4">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Latest News & Events</h2>
                <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                Stay up to date with the latest happenings at Vetri Vikaas.
                </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {latestNews.map(article => {
                    const image = getNewsImage(article.imageUrl);
                    return (
                        <Card key={article.id} className="overflow-hidden">
                            {image && (
                                <div className="aspect-video relative">
                                    <Image src={image.imageUrl} alt={article.title} fill className="object-cover" data-ai-hint={image.imageHint} />
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle>{article.title}</CardTitle>
                                <CardDescription>{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{article.summary}</p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline" asChild className="w-full">
                                    <Link href="/news">Read More</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Join Us?</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg">
            Become a part of the Vetri Vikaas family. Explore our programs and start your application today.
          </p>
          <div className="mt-8">
            <Button size="lg" variant="secondary" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/admissions">Admissions Info</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
