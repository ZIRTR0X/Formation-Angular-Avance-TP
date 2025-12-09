import { inject, Injectable } from '@angular/core';
import { Movie } from './models/movie.model';
import { MoviePayload } from './models/movie-payload.model';
import { environment } from '../../../environments/environments';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private readonly http = inject(HttpClient);

  async getMovies(): Promise<Movie[]> {
    const responses: MoviePayload[] = await firstValueFrom(this.http.get<MoviePayload[]>(`${environment.apiUrl}/rest/v1/movies?select=*`));
    return responses.length > 0 ? responses.map(this.mapToMovie) : [];
  }

  async getMovie(id: string): Promise<Movie | null> {
    const responses: MoviePayload[] = await firstValueFrom(this.http.get<MoviePayload[]>(`${environment.apiUrl}/rest/v1/movies?id=eq.${id}`));
    return responses.length > 0 ? this.mapToMovie(responses[0]) : null;
  }

  addMovie(movie: Movie): Movie {
    return movie;
  }

  private mapToMovie(payload: MoviePayload): Movie {
    return {
      id: payload.id,
      title: payload.title,
      description: payload.description,
      releaseDate: payload.release_date,
      mainActors: payload.main_actors,
      rottenTomatoesScore: payload.rotten_tomatoes_score,
      director: payload.director,
      producer: payload.producer
    };
  }
}
