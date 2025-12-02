export interface Movie {
  id: string;
  title: string;
  year: string;
  rating: string;
  genres: string[];
  description: string;
  posterUrl: string;
  type: 'film' | 'series';
  videoUrl?: string;
}

export interface HeroContent {
  movieId: string;
}