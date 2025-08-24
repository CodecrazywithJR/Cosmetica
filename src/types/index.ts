export interface Treatment {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  objective: Record<string, string>;
  suitableFor: Record<string, string>;
  process: Record<string, string[]>;
  duration: number; // in minutes
  price: number;
  currency: string;
  image: string;
  beforeAfter?: {
    before: string;
    after: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: Record<string, string>;
  treatment: string;
}

export type Language = 'en' | 'fr' | 'ru' | 'uk' | 'hy';