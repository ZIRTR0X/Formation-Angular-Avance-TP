import { Component, computed, inject, linkedSignal, OnInit } from '@angular/core';
import { Movie } from '../../ressources/movies/models/movie.model';
import { MovieCardComponent } from '../../ressources/movies/movie-card/movie-card.component';

import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MoviesStore } from '../../ressources/movies/stores/movies.store';

@Component({
  selector: 'app-movies-list-page',
  imports: [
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
export class MoviesListPage implements OnInit{

  ngOnInit(): void {
    this.movieStore.getMovies();
  }

  readonly movies = computed<Movie[]>(() => this.movieStore.movies());
  readonly moviesCount = computed(() => this.movies().length);
  readonly moviesCountLinked = linkedSignal(() => this.movies().length);
  readonly movieStore = inject(MoviesStore);
  readonly isLoading = computed(() => this.movieStore.isLoading());

  add(): void {
    this.moviesCountLinked.update((count) => count + 1);  
  }

  readonly movieForm: FormGroup = new FormGroup({
      title: new FormControl(''),
      description: new FormControl(''),
      releaseDate: new FormControl(new Date())
  })

  onSubmit(): void {
    this.movieStore.addMovie(this.movieForm.value);
    this.movieForm.reset();
  }

}
