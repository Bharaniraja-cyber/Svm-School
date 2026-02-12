import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">About Vetri Vikaas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {aboutImage && (
            <div className="relative h-96 w-full overflow-hidden rounded-lg">
                <Image src={aboutImage.imageUrl} alt={aboutImage.description} fill className="object-cover" data-ai-hint={aboutImage.imageHint} />
            </div>
          )}
          <div className="prose max-w-none dark:prose-invert">
            <h2>Our Mission</h2>
            <p>
              To nurture inquiring, knowledgeable and caring young life-long learners who are engaged citizens of the world. We are committed to academic excellence and the holistic development of every child.
            </p>
            <h2>Our Vision</h2>
            <p>
              To be a leading institution of learning where students are prepared to thrive in a complex, interconnected world. We envision a community where curiosity is celebrated, and every student is empowered to achieve their personal best.
            </p>
            <h2>Our History</h2>
            <p>
              Founded in 1984, Vetri Vikaas has a long-standing tradition of academic distinction. From our humble beginnings, we have grown into a vibrant institution serving hundreds of students, guided by our founding principles of integrity, respect, and a passion for learning.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
