'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { handleSummarize } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader, CheckCircle, AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Summarizing...
        </>
      ) : (
        'Summarize Material'
      )}
    </Button>
  );
}

export default function SummarizerPage() {
  const [state, formAction] = useFormState(handleSummarize, null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.error) {
        toast({
            variant: "destructive",
            title: "Summarization Error",
            description: state.error,
        });
    }
  }, [state, toast])

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>AI-Powered Content Tool</CardTitle>
            <CardDescription>
              Create concise summaries of course material. The AI uses the
              provided knowledge base to ensure accuracy.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="course-material">Course Material</Label>
              <Textarea
                id="course-material"
                name="courseMaterial"
                placeholder="Paste the course material you want to summarize here."
                rows={8}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="knowledge-base">Knowledge Base Context</Label>
              <Textarea
                id="knowledge-base"
                name="knowledgeBaseContext"
                placeholder="Provide trusted context from a knowledge base to help verify the summary."
                rows={5}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Generated Summary</CardTitle>
          <CardDescription>
            The generated and vetted summary will appear below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {state?.summary ? (
            <div className="space-y-4">
                <div className='flex items-center gap-2'>
                    <h3 className="font-semibold">Vetting Status:</h3>
                    <Badge variant={state.vettingStatus ? "default" : "destructive"}>
                        {state.vettingStatus ? <CheckCircle className="mr-2 h-4 w-4" /> : <AlertTriangle className="mr-2 h-4 w-4" />}
                        {state.vettingStatus ? 'Accurate & Reliable' : 'Issues Found'}
                    </Badge>
                </div>
              <div
                className="prose prose-sm max-w-none dark:prose-invert"
              >
                <p>{state.summary}</p>
              </div>
              {state.vettingNotes && (
                <div>
                  <h3 className="font-semibold">Vetting Notes:</h3>
                  <p className="text-sm text-muted-foreground italic">
                    {state.vettingNotes}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
              <p className="text-muted-foreground">Your summary will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
