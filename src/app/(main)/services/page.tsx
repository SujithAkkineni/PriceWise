
'use client';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

// TODO: Replace with your actual data types.
// This is a placeholder.
type Service = {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  prices: { provider: string; price: number; unit: string }[];
};

export default function ServicesPage() {
  const { firestore } = useFirebase();
  const servicesCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, 'services') : null),
    [firestore]
  );
  const { data: services, isLoading } =
    useCollection<Service>(servicesCollection);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Service Comparison
        </h1>
        <p className="text-muted-foreground">
          Compare prices for car rentals, insurance, and more.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services?.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const { toast } = useToast();
  const bestPrice = service.prices
    ? Math.min(...service.prices.map((p) => p.price))
    : 0;

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <div className="relative">
        <Image
          src={service.imageUrl}
          alt={`Image for ${service.name}`}
          width={600}
          height={400}
          className="aspect-video w-full object-cover"
          data-ai-hint={service.imageHint}
        />
        <Badge
          variant="secondary"
          className="absolute right-2 top-2 bg-background/80"
        >
          {service.category}
        </Badge>
      </div>
      <CardHeader>
        <CardTitle className="font-headline tracking-normal">
          {service.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Prices starting from:</h3>
          <p className="text-3xl font-bold text-accent-foreground">
            ${bestPrice.toFixed(2)}
            <span className="text-sm font-normal text-muted-foreground">
              /{service.prices?.[0]?.unit}
            </span>
          </p>
          <ul className="space-y-1 pt-2 text-sm text-muted-foreground">
            {service.prices?.map((p) => (
              <li key={p.provider} className="flex justify-between">
                <span>{p.provider}</span>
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
              title: 'Getting Quote',
              description: `Requesting a quote for ${service.name}.`,
            });
          }}
        >
          Get a Quote
        </Button>
      </CardFooter>
    </Card>
  );
}
