export interface Movie {
    id: number;
    title: string;
    description: string;
    releaseDate: Date;
    mainActors: string[];
    rottenTomatoesScore: number;
    director: string;
    producer: string;
}