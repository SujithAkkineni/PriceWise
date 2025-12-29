'use server';

import { z } from 'zod';

const recommendationSchema = z.object({
  category: z.string(),
  budget: z.string(),
  interests: z.string(),
});

export async function getRecommendations(formData: FormData) {
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network latency & AI processing

  const parsed = recommendationSchema.safeParse({
    category: formData.get('category'),
    budget: formData.get('budget'),
    interests: formData.get('interests'),
  });

  if (!parsed.success) {
    return { error: 'Invalid input.' };
  }

  const { category, budget, interests } = parsed.data;

  // Mock AI logic
  const recommendations = [
    {
      id: 1,
      title: `Best ${category} Deal for You!`,
      description: `Based on your interest in "${interests}" and a budget of ${budget}, we recommend this exclusive offer. It's a limited-time deal!`,
      platform: 'PriceWise Exclusive',
      price: parseFloat(budget) * 0.8,
    },
    {
      id: 2,
      title: `Top-rated ${category} Option`,
      description: `A highly-rated option that fits your interests. Great value for money and loved by users who also like "${interests}".`,
      platform: 'Community Choice',
      price: parseFloat(budget) * 1.1,
    },
    {
      id: 3,
      title: 'Budget-Friendly Choice',
      description: `An excellent choice if you're looking to save. While simple, it covers all the basics related to your interest in "${interests}".`,
      platform: 'Smart Savers',
      price: parseFloat(budget) * 0.5,
    },
  ];

  return { recommendations };
}