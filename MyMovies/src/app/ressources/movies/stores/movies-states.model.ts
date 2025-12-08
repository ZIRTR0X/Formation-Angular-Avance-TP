import { HttpErrorResponse } from "@angular/common/http";
import { Movie } from "../models/movie.model";

export type MoviesState = {
  movies: Movie[] | [];
  movie: Movie | null;
  isLoading: boolean;
  error: HttpErrorResponse | null;
};

export const DEFAULT_MOVIES_STATE: MoviesState = {
  movies: [],
  movie: null,
  isLoading: false,
  error: null,
};