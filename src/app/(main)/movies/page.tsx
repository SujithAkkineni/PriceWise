
'use client';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/star-rating';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

// TODO: Replace with your actual data types.
// This is a placeholder.
type Movie = {
  id: string;
  title: string;
  genre: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  imageHint: string;
  prices: { platform: string; price: number }[];
};

export default function MoviesPage() {
  const { firestore } = useFirebase();
  const moviesCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, 'movies') : null),
    [firestore]
  );
  const { data: movies, isLoading } = useCollection<Movie>(moviesCollection);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Movie Deals
        </h1>
        <p className="text-muted-foreground">
          Compare ticket prices from your favorite platforms.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies?.map((movie: Movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

function MovieCard({ movie }: { movie: Movie }) {
  const { toast } = useToast();
  const bestPrice = movie.prices
    ? Math.min(...movie.prices.map((p) => p.price))
    : 0;
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <div className="relative">
        <Image
          src={movie.imageUrl}
          alt={`Poster for ${movie.title}`}
          width={400}
          height={600}
          className="aspect-[2/3] w-full object-cover"
          data-ai-hint={movie.imageHint}
        />
        <Badge
          variant="secondary"
          className="absolute right-2 top-2 bg-background/80"
        >
          {movie.genre}
        </Badge>
      </div>
      <CardHeader>
        <CardTitle className="font-headline tracking-normal">
          {movie.title}
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <StarRating rating={movie.rating} />
          <span>({movie.reviews?.toLocaleString()})</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Prices:</h3>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {movie.prices?.map((p) => (
              <li key={p.platform} className="flex justify-between">
                <span>{p.platform}</span>
                <span
                  className={
                    p.price === bestPrice
                      ? 'font-bold text-accent-foreground'
                      : 'text-foreground'
                  }
                >
                  ${p.price.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full bg-primary hover:bg-primary/90"
          onClick={() => {
            toast({
              title: 'Finding Best Deal!',
              description: `Searching for the best deal for ${movie.title}.`,
            });
          }}
        >
          Find Best Deal
        </Button>
      </CardFooter>
    </Card>
  );
}
