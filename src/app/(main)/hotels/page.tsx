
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
import { StarRating } from '@/components/star-rating';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

// TODO: Replace with your actual data types.
// This is a placeholder.
type Hotel = {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  imageHint: string;
  prices: { platform: string; price: number }[];
};

export default function HotelsPage() {
  const { firestore } = useFirebase();
  const hotelsCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, 'hotels') : null),
    [firestore]
  );
  const { data: hotels, isLoading } = useCollection<Hotel>(hotelsCollection);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Hotel Stays
        </h1>
        <p className="text-muted-foreground">
          Find the perfect hotel at the best price.
        </p>
      </header>
      <div className="mb-6 rounded-lg border bg-card p-4">
        <form className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Where are you going?" className="pl-10" />
          </div>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Check-in"
              type="text"
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => (e.target.type = 'text')}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Check-out"
              type="text"
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => (e.target.type = 'text')}
              className="pl-10"
            />
          </div>
          <Button type="submit" className="w-full">
            Search
          </Button>
        </form>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {hotels?.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  const { toast } = useToast();
  const bestPrice = hotel.prices
    ? Math.min(...hotel.prices.map((p) => p.price))
    : 0;
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <div className="relative">
        <Image
          src={hotel.imageUrl}
          alt={`Photo of ${hotel.name}`}
          width={600}
          height={400}
          className="aspect-video w-full object-cover"
          data-ai-hint={hotel.imageHint}
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline tracking-normal">
          {hotel.name}
        </CardTitle>
        <CardDescription>{hotel.location}</CardDescription>
        <div className="flex items-center gap-2 pt-1 text-sm text-muted-foreground">
          <StarRating rating={hotel.rating} />
          <span>({hotel.reviews.toLocaleString()} reviews)</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Prices from:</h3>
          <p className="text-3xl font-bold text-accent-foreground">
            ${bestPrice.toFixed(2)}
            <span className="text-sm font-normal text-muted-foreground">
              /night
            </span>
          </p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {hotel.prices?.map((p) => (
              <li key={p.platform} className="flex justify-between">
                <span>{p.platform}</span>
                <span className="font-medium text-foreground">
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
              title: 'Deal Selected!',
              description: `You're viewing the deal for ${hotel.name}.`,
            });
          }}
        >
          View Deal
        </Button>
      </CardFooter>
    </Card>
  );
}
