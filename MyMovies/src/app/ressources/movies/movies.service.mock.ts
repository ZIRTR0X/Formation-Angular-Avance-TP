import { Injectable } from '@angular/core';
import { Movie } from './models/movie.model';
import { MOVIES_MOCK } from './movies.mock';

@Injectable({
  providedIn: 'root',
})
export class MoviesServiceMock {
  getMovies(): Promise<Movie[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOVIES_MOCK);
      }, 1000);
    });
  }

  getMovie(id: string): Promise<Movie | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOVIES_MOCK.find((movie: Movie) => movie.id === parseInt(id)) ?? null);
      }, 1000);
    });
  }

  addMovie(movie: Movie): Movie {
    return movie;
  }
}
