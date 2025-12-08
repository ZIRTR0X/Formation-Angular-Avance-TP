export interface MoviePayload {
  id: number;
  title: string;
  description: string;
  release_date: Date;
  main_actors: string[];
  rotten_tomatoes_score: number;
  director: string;
  producer: string;
}