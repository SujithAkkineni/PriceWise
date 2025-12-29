import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return {
      imageUrl: 'https://picsum.photos/seed/placeholder/600/400',
      imageHint: 'placeholder',
    };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export const movies = [
  {
    id: 1,
    title: 'Galaxy Runners',
    genre: 'Sci-Fi',
    rating: 4.5,
    reviews: 1258,
    ...findImage('movie-1'),
    prices: [
      { platform: 'BookMyShow', price: 15.99 },
      { platform: 'Cineplex', price: 16.5 },
      { platform: 'Movietickets', price: 15.75 },
    ],
  },
  {
    id: 2,
    title: 'The Last Stand',
    genre: 'Action',
    rating: 4.2,
    reviews: 980,
    ...findImage('movie-2'),
    prices: [
      { platform: 'BookMyShow', price: 14.5 },
      { platform: 'Cineplex', price: 14.0 },
      { platform: 'Movietickets', price: 14.99 },
    ],
  },
  {
    id: 3,
    title: 'Laugh Riot',
    genre: 'Comedy',
    rating: 4.8,
    reviews: 2100,
    ...findImage('movie-3'),
    prices: [
      { platform: 'BookMyShow', price: 12.0 },
      { platform: 'Cineplex', price: 12.5 },
      { platform: 'Movietickets', price: 11.99 },
    ],
  },
  {
    id: 4,
    title: 'A Tearful Goodbye',
    genre: 'Drama',
    rating: 4.6,
    reviews: 1500,
    ...findImage('movie-4'),
    prices: [
      { platform: 'BookMyShow', price: 13.5 },
      { platform: 'Cineplex', price: 13.75 },
      { platform: 'Movietickets', price: 13.0 },
    ],
  },
];

export const hotels = [
  {
    id: 1,
    name: 'The Grand Celestial Hotel',
    location: 'New York, USA',
    rating: 4.8,
    reviews: 3200,
    ...findImage('hotel-1'),
    prices: [
      { platform: 'Booking.com', price: 299 },
      { platform: 'Agoda', price: 310 },
      { platform: 'Expedia', price: 305 },
    ],
  },
  {
    id: 2,
    name: 'Serenity Boutique Inn',
    location: 'Kyoto, Japan',
    rating: 4.9,
    reviews: 1800,
    ...findImage('hotel-2'),
    prices: [
      { platform: 'Booking.com', price: 450 },
      { platform: 'Agoda', price: 445 },
      { platform: 'Expedia', price: 455 },
    ],
  },
  {
    id: 3,
    name: 'Azure Beach Resort',
    location: 'Maldives',
    rating: 4.7,
    reviews: 2500,
    ...findImage('hotel-3'),
    prices: [
      { platform: 'Booking.com', price: 780 },
      { platform: 'Agoda', price: 790 },
      { platform: 'Expedia', price: 775 },
    ],
  },
  {
    id: 4,
    name: 'Metropolis View Hotel',
    location: 'Tokyo, Japan',
    rating: 4.6,
    reviews: 4100,
    ...findImage('hotel-4'),
    prices: [
      { platform: 'Booking.com', price: 250 },
      { platform: 'Agoda', price: 240 },
      { platform: 'Expedia', price: 260 },
    ],
  },
];

export const flights = [
  { id: 1, airline: 'Indigo', from: 'DEL', to: 'BOM', price: 75, duration: '2h 15m' },
  { id: 2, airline: 'Vistara', from: 'DEL', to: 'BOM', price: 85, duration: '2h 05m' },
  { id: 3, airline: 'Air India', from: 'DEL', to: 'BOM', price: 80, duration: '2h 10m' },
];

export const trains = [
  { id: 1, operator: 'Indian Railways', from: 'NDLS', to: 'BCT', price: 25, duration: '15h 30m' },
  { id: 2, operator: 'Tejas Express', from: 'NDLS', to: 'BCT', price: 45, duration: '13h 00m' },
];

export const buses = [
  { id: 1, operator: 'RedBus', from: 'Delhi', to: 'Mumbai', price: 15, duration: '26h' },
  { id: 2, operator: 'Zingbus', from: 'Delhi', to: 'Mumbai', price: 18, duration: '25h 30m' },
];

export const services = [
  {
    id: 1,
    name: 'City Car Rentals',
    category: 'Car Rental',
    ...findImage('service-car'),
    prices: [
      { provider: 'Hertz', price: 45, unit: 'day' },
      { provider: 'Avis', price: 50, unit: 'day' },
      { provider: 'Enterprise', price: 48, unit: 'day' },
    ],
  },
  {
    id: 2,
    name: 'SecureLife Insurance',
    category: 'Insurance',
    ...findImage('service-insurance'),
    prices: [
      { provider: 'Allstate', price: 99, unit: 'month' },
      { provider: 'Geico', price: 95, unit: 'month' },
      { provider: 'State Farm', price: 102, unit: 'month' },
    ],
  },
];

export const travelImages = {
  flights: findImage('travel-flight'),
  trains: findImage('travel-train'),
  buses: findImage('travel-bus'),
};

export type Movie = (typeof movies)[0];
export type Hotel = (typeof hotels)[0];
export type Flight = (typeof flights)[0];
export type Train = (typeof trains)[0];
export type Bus = (typeof buses)[0];
export type Service = (typeof services)[0];
