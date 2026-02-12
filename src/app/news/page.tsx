import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { news, type NewsArticle } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function NewsPage() {
    const getImage = (imageId: string) => {
        return PlaceHolderImages.find(img => img.id === imageId);
    }

  return (
    <div className="grid gap-6">
        <div className="flex items-center">
            <div>
                <h1 className="text-3xl font-bold">Campus News</h1>
                <p className="text-muted-foreground">The latest updates and announcements from around the university.</p>
            </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((article: NewsArticle) => {
                const image = getImage(article.imageUrl);
                return (
                    <Card key={article.id}>
                        <CardHeader>
                            {image && (
                                <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                                    <Image 
                                        src={image.imageUrl}
                                        alt={article.title}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={image.imageHint}
                                    />
                                </div>
                            )}
                            <CardTitle className="pt-4">{article.title}</CardTitle>
                            <CardDescription>
                                {new Date(article.date).toLocaleDateString("en-US", {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{article.summary}</p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">Read More</Button>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
    </div>
  );
}
