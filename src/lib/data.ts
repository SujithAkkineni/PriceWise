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

export const movies = [];
export const hotels = [];
export const flights = [];
export const trains = [];
export const buses = [];
export const services = [];
export const travelImages = {
  flights: findImage('travel-flight'),
  trains: findImage('travel-train'),
  buses: findImage('travel-bus'),
};

export type Movie = {
  id: number;
  title: string;
  genre: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  imageHint: string;
  prices: { platform: string; price: number }[];
};

export type Hotel = {
  id: number;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  imageHint: string;
  prices: { platform: string; price: number }[];
};

export type Flight = {
  id: number;
  airline: string;
  from: string;
  to: string;
  price: number;
  duration: string;
};

export type Train = {
  id: number;
  operator: string;
  from: string;
  to: string;
  price: number;
  duration: string;
};

export type Bus = {
  id: number;
  operator: string;
  from: string;
  to: string;
  price: number;
  duration: string;
};

export type Service = {
  id: number;
  name: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  prices: { provider: string; price: number; unit: string }[];
};
