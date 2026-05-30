export interface DuoBucketItem {
  id: string;
  title: string;
  category: 'nature' | 'adventure' | 'romantic' | 'food';
  completed: boolean;
  custom?: boolean;
  sticker?: 'heart' | 'stamp' | 'star' | 'plane';
}

export interface MatcherArchetype {
  id: string;
  name: string;
  description: string;
  recommendedLoc: string;
  themeQuote: string;
  accent: string;
}

export interface TravelPartnerMatch {
  id: string;
  name: string;
  age: number;
  matchPercent: number;
  avatar: string;
  archetype: string;
  tagline: string;
  sharedWanderlust: string[];
  storySnippet: string;
}

export interface UserTicket {
  name: string;
  archetypeId: string;
  datingStyleId: string;
  contact: string;
  gate: string;
  seat: string;
  date: string;
}
