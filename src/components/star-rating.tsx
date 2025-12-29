import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
};

export function StarRating({
  rating,
  totalStars = 5,
  className,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const partialStar = rating % 1;
  const emptyStars = totalStars - Math.ceil(rating);

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 fill-accent text-accent" />
      ))}
      {partialStar > 0 && (
        <div className="relative h-4 w-4">
          <Star className="absolute h-4 w-4 text-accent" />
          <div
            className="h-4 overflow-hidden"
            style={{ width: `${partialStar * 100}%` }}
          >
            <Star className="h-4 w-4 fill-accent text-accent" />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-muted-foreground/20" />
      ))}
    </div>
  );
}