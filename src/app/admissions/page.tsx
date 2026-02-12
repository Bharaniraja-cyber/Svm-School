import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AdmissionsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Admissions Process</CardTitle>
            <CardDescription>Follow these steps to join the Vetri Vikaas family.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg">1. Online Application</h3>
              <p className="text-muted-foreground">Submit the online application form with all the required documents and pay the application fee.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">2. Entrance Examination</h3>
              <p className="text-muted-foreground">Eligible candidates will be invited for an entrance test to assess their academic capabilities.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">3. Personal Interview</h3>
              <p className="text-muted-foreground">Shortlisted candidates will have an interview with the admissions committee and the Principal.</p>
            </div>
             <div>
              <h3 className="font-semibold text-lg">4. Admission Offer</h3>
              <p className="text-muted-foreground">Successful candidates will receive an admission offer. The seat must be confirmed by paying the admission fee within the stipulated time.</p>
            </div>
          </CardContent>
        </Card>
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Apply Now</CardTitle>
                    <CardDescription>Ready to start your journey with us? Click the button below to access our online application portal.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button size="lg" asChild>
                        <Link href="#">Application Portal <ArrowRight className="ml-2 h-5 w-5" /></Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Important Dates</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li><span className="font-semibold text-foreground">Application Opens:</span> November 1st, 2024</li>
                        <li><span className="font-semibold text-foreground">Application Deadline:</span> January 31st, 2025</li>
                        <li><span className="font-semibold text-foreground">Entrance Exam:</span> February 15th, 2025</li>
                        <li><span className="font-semibold text-foreground">Interviews:</span> Late February / Early March 2025</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
