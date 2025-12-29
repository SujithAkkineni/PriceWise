"use client";

import { useFormState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getRecommendations } from '@/app/actions';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  recommendations: [],
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Thinking...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export function RecommendationTool() {
  const [state, formAction] = useFormState(getRecommendations, initialState as any);
  const { toast } = useToast();

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Preferences</CardTitle>
            <CardDescription>
              Tell us what you're looking for, and our AI will find the best
              deals for you.
            </CardDescription>
          </CardHeader>
          <form action={formAction}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" defaultValue="movies">
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="movies">Movies</SelectItem>
                    <SelectItem value="hotels">Hotels</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget ($)</Label>
                <Input
                  id="budget"
                  name="budget"
                  type="number"
                  placeholder="e.g., 50"
                  defaultValue="50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Interests</Label>
                <Input
                  id="interests"
                  name="interests"
                  placeholder="e.g., Sci-Fi, Beach, Adventure"
                  defaultValue="adventure"
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI Recommendations
            </CardTitle>
            <CardDescription>
              Here are the top deals we've found just for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
            {!state.recommendations || state.recommendations.length === 0 ? (
                <div className="text-center text-muted-foreground p-8">
                    <p>Your personalized deals will appear here.</p>
                </div>
            ) : (
                <div className="space-y-4">
                {state.recommendations.map((rec: any) => (
                    <Card key={rec.id} className="bg-card/50">
                    <CardHeader>
                        <CardTitle className="text-lg">{rec.title}</CardTitle>
                        <CardDescription>{rec.platform}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>{rec.description}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                        <p className="text-xl font-bold">${rec.price.toFixed(2)}</p>
                        <Button onClick={() => {
                          toast({
                            title: "Deal Selected!",
                            description: `You're viewing the deal for ${rec.title}.`,
                          });
                        }}>View Deal</Button>
                    </CardFooter>
                    </Card>
                ))}
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
