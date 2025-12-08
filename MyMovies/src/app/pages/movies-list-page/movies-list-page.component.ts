import { Component, computed, linkedSignal, signal } from '@angular/core';
import { MOVIES_MOCK } from '../../ressources/movies/movies.mock';
import { Movie } from '../../ressources/movies/models/movie.model';
import { MovieCardComponent } from '../../ressources/movies/movie-card/movie-card.component';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-movies-list-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MovieCardComponent
  ],
  providers: [
    provideNativeDateAdapter()
  ],
  templateUrl: './movies-list-page.html',
  styleUrl: './movies-list-page.css',
})
export class MoviesListPage {

  readonly movies = signal<Movie[]>(MOVIES_MOCK);
  readonly moviesCount = computed(() => this.movies().length);
  readonly moviesCountLinked = linkedSignal(() => this.movies().length);

  add(): void {
    this.moviesCountLinked.update((count) => count + 1);  
  }

  readonly movieForm: FormGroup = new FormGroup({
      title: new FormControl(''),
      description: new FormControl(''),
      releaseDate: new FormControl(new Date())
  })

  onSubmit(): void {

    this.movies.update((movies) => [
      ...movies,
      this.movieForm.value
    ]);
    
    this.movieForm.reset();
  }

}
