import { RecommendationTool } from '@/components/recommendation-tool';

export default function RecommendationsPage() {
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Deals For You
        </h1>
        <p className="text-muted-foreground">
          Let our AI find personalized deals based on your preferences.
        </p>
      </header>
      <RecommendationTool />
    </div>
  );
}