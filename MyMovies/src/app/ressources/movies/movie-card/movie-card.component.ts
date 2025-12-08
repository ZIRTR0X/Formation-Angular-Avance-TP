import { Component, inject, input } from '@angular/core';
import { Movie } from '../models/movie.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movies-card',
  imports: [
    CommonModule
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCardComponent {
  readonly movieInput = input.required<Movie>();
  readonly router = inject(Router);

  onMovieClick(): void {
    this.router.navigate(['/movie', this.movieInput().id]);
  }
}
