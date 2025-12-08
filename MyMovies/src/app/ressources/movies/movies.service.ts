import { Injectable } from '@angular/core';
import { Movie } from './models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  getMovies(): Promise<Movie[]> {
    return Promise.resolve([]);
  }

  getMovie(movieId: string): Promise<null> {
    return Promise.resolve(null);
  }

  addMovie(movie: Movie): Movie {
    return movie;
  }
}
