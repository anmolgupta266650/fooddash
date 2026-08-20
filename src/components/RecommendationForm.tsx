'use client';

import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getSuggestions } from '@/app/ai-recommendations/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function RecommendationForm() {
    const [isPending, startTransition] = useTransition();
    const [suggestions, setSuggestions] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuggestions(null);
        const formData = new FormData(event.currentTarget);
        const pastOrders = formData.get('pastOrders') as string;
        const ingredients = formData.get('ingredients') as string;

        startTransition(async () => {
            const result = await getSuggestions(pastOrders, ingredients);
            if (result.startsWith('Sorry')) {
                setError(result);
            } else {
                setSuggestions(result);
            }
        });
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline">
                            <Wand2 className="h-6 w-6 text-primary"/>
                            AI Menu Suggestion Tool
                        </CardTitle>
                        <CardDescription>
                            Let our AI help you decide what to eat! Enter your past orders and ingredients a restaurant has, and we'll suggest some items.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="pastOrders">Your Past Orders</Label>
                            <Textarea name="pastOrders" id="pastOrders" placeholder="e.g., Pepperoni Pizza, Chicken Tenders, California Roll" required />
                            <p className="text-sm text-muted-foreground">List some things you've enjoyed before.</p>
                        </div>
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="ingredients">Restaurant's Available Ingredients</Label>
                            <Textarea name="ingredients" id="ingredients" placeholder="e.g., dough, tomato sauce, cheese, chicken, beef, lettuce, rice" required />
                             <p className="text-sm text-muted-foreground">What ingredients does the restaurant have on hand?</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                "Get Suggestions"
                            )}
                        </Button>
                    </CardFooter>
                </Card>
            </form>

            {isPending && (
                 <Card className="mt-6 animate-pulse">
                    <CardHeader>
                        <div className="h-6 w-1/3 bg-muted rounded"></div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="h-4 w-full bg-muted rounded"></div>
                        <div className="h-4 w-5/6 bg-muted rounded"></div>
                         <div className="h-4 w-3/4 bg-muted rounded"></div>
                    </CardContent>
                </Card>
            )}

            {error && (
                <Alert variant="destructive" className="mt-6">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {suggestions && (
                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle className="font-headline">Here are your suggestions!</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="max-w-none">
                            {suggestions.split('\n').map((line, index) => (
                                <p key={index}>{line}</p>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
