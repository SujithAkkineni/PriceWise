
'use client';
import Image from 'next/image';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  flights as staticFlights,
  trains as staticTrains,
  buses as staticBuses,
  travelImages,
} from '@/lib/data';
import { Plane, TrainFront, Bus as BusIcon, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

// TODO: Replace with your actual data types.
// This is a placeholder.
type Travel = {
  id: string;
  type: string;
  from: string;
  to: string;
  duration: string;
  price: number;
  operator?: string; // For trains and buses
  airline?: string; // For flights
};

export default function TravelPage() {
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Travel Deals
        </h1>
        <p className="text-muted-foreground">
          Compare prices for flights, trains, and buses.
        </p>
      </header>
      <Tabs defaultValue="flights" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="flights">
            <Plane className="mr-2 h-4 w-4" />
            Flights
          </TabsTrigger>
          <TabsTrigger value="trains">
            <TrainFront className="mr-2 h-4 w-4" />
            Trains
          </TabsTrigger>
          <TabsTrigger value="buses">
            <BusIcon className="mr-2 h-4 w-4" />
            Buses
          </TabsTrigger>
        </TabsList>
        <TabsContent value="flights">
          <TravelSearch
            type="flights"
            heroImage={travelImages.flights.imageUrl}
            heroHint={travelImages.flights.imageHint}
            results={<FlightResults />}
            Icon={Plane}
          />
        </TabsContent>
        <TabsContent value="trains">
          <TravelSearch
            type="trains"
            heroImage={travelImages.trains.imageUrl}
            heroHint={travelImages.trains.imageHint}
            results={<TrainResults />}
            Icon={TrainFront}
          />
        </TabsContent>
        <TabsContent value="buses">
          <TravelSearch
            type="buses"
            heroImage={travelImages.buses.imageUrl}
            heroHint={travelImages.buses.imageHint}
            results={<BusResults />}
            Icon={BusIcon}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TravelSearch({
  type,
  heroImage,
  heroHint,
  results,
  Icon,
}: {
  type: string;
  heroImage: string;
  heroHint: string;
  results: React.ReactNode;
  Icon: LucideIcon;
}) {
  return (
    <Card>
      <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
        <Image
          src={heroImage}
          alt={`${type} travel`}
          fill
          className="object-cover"
          data-ai-hint={heroHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <CardContent className="p-4 sm:p-6">
        <form className="mb-6 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Input placeholder="From" />
          </div>
          <div className="lg:col-span-2">
            <Input placeholder="To" />
          </div>
          <Button type="submit" className="w-full">
            Search
          </Button>
        </form>
        {results}
      </CardContent>
    </Card>
  );
}

function FlightResults() {
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const travelCollection = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'travels'), where('type', '==', 'flight'))
        : null,
    [firestore]
  );
  const { data: flights, isLoading } = useCollection<Travel>(travelCollection);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Airline</TableHead>
          <TableHead>Route</TableHead>
          <TableHead>Duration</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {flights?.map((flight: Travel) => (
          <TableRow key={flight.id}>
            <TableCell className="font-medium">{flight.airline}</TableCell>
            <TableCell className="flex items-center gap-2">
              {flight.from}{' '}
              <ArrowRight className="h-4 w-4 text-muted-foreground" />{' '}
              {flight.to}
            </TableCell>
            <TableCell>{flight.duration}</TableCell>
            <TableCell className="text-right font-semibold">
              ${flight.price.toFixed(2)}
            </TableCell>
            <TableCell className="text-right">
              <Button
                size="sm"
                onClick={() => {
                  toast({
                    title: 'Booking Flight',
                    description: `Booking flight with ${flight.airline}.`,
                  });
                }}
              >
                Book
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function TrainResults() {
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const travelCollection = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'travels'), where('type', '==', 'train'))
        : null,
    [firestore]
  );
  const { data: trains, isLoading } = useCollection<Travel>(travelCollection);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Operator</TableHead>
          <TableHead>Route</TableHead>
          <TableHead>Duration</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {trains?.map((train: Travel) => (
          <TableRow key={train.id}>
            <TableCell className="font-medium">{train.operator}</TableCell>
            <TableCell className="flex items-center gap-2">
              {train.from}{' '}
              <ArrowRight className="h-4 w-4 text-muted-foreground" /> {train.to}
            </TableCell>
            <TableCell>{train.duration}</TableCell>
            <TableCell className="text-right font-semibold">
              ${train.price.toFixed(2)}
            </TableCell>
            <TableCell className="text-right">
              <Button
                size="sm"
                onClick={() => {
                  toast({
                    title: 'Booking Train',
                    description: `Booking train with ${train.operator}.`,
                  });
                }}
              >
                Book
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function BusResults() {
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const travelCollection = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'travels'), where('type', '==', 'bus'))
        : null,
    [firestore]
  );
  const { data: buses, isLoading } = useCollection<Travel>(travelCollection);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Operator</TableHead>
          <TableHead>Route</TableHead>
          <TableHead>Duration</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {buses?.map((bus: Travel) => (
          <TableRow key={bus.id}>
            <TableCell className="font-medium">{bus.operator}</TableCell>
            <TableCell className="flex items-center gap-2">
              {bus.from} <ArrowRight className="h-4 w-4 text-muted-foreground" />{' '}
              {bus.to}
            </TableCell>
            <TableCell>{bus.duration}</TableCell>
            <TableCell className="text-right font-semibold">
              ${bus.price.toFixed(2)}
            </TableCell>
            <TableCell className="text-right">
              <Button
                size="sm"
                onClick={() => {
                  toast({
                    title: 'Booking Bus',
                    description: `Booking bus with ${bus.operator}.`,
                  });
                }}
              >
                Book
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
