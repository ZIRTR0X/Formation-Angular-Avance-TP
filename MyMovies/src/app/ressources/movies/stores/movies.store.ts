import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { DEFAULT_MOVIES_STATE } from './movies-states.model';
import { MoviesService } from '../movies.service';
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Movie } from '../models/movie.model';

export const MoviesStore = signalStore(
  { providedIn: 'root' },
  withState(DEFAULT_MOVIES_STATE),
  withMethods((store) => {
    const moviesService: MoviesService = inject(MoviesService);

    const getMovies = async (): Promise<void> => {
      patchState(store, { isLoading: true, error: null });

      try {
        const movies = await moviesService.getMovies();
        patchState(store, { isLoading: false, movies: movies });

      } catch (error) {
        if (error instanceof HttpErrorResponse) {
          patchState(store, { isLoading: false, error: error });
        }
      }
    };

    const getMovie = async (movieId: string): Promise<void> => {
      patchState(store, { isLoading: true, error: null });

      try {
        const movie = await moviesService.getMovie(movieId);
        patchState(store, { isLoading: false, movie: movie });
        
      } catch (error) {
        if (error instanceof HttpErrorResponse) {
          patchState(store, { isLoading: false, error: error });
        }
      }
    };

    const addMovie = (movie: Movie) => {
      patchState(store, { isLoading: true, error: null });
    
      try {
        const updatedMovies = moviesService.addMovie(movie);
        patchState(store, { isLoading: false, movies: [...store.movies(), updatedMovies] });
        
      } catch (error) {
        if (error instanceof HttpErrorResponse) {
          patchState(store, { isLoading: false, error: error });
        }
      }
    };

    return { getMovies, getMovie, addMovie };
  })
);