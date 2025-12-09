import { Component, computed, inject, input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MoviesStore } from '../../ressources/movies/stores/movies.store';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-movie-details-page',
  imports: [
    CommonModule,
    TranslatePipe,
  ],
  templateUrl: './movie-details-page.html',
  styleUrl: './movie-details-page.css',
})
export class MovieDetailsPage implements OnInit {
  readonly movieId = input.required<string>();
  readonly moviesStore = inject(MoviesStore);

  readonly imageMovieUrl = computed(
    () =>
      `https://myjctwoajherdjrsywwp.supabase.co/storage/v1/object/public/images/movies/${this.movieId()}.jpg`
  );

  readonly movieInput = computed(() => this.moviesStore.movie());

  ngOnInit(): void {
    this.moviesStore.getMovie(this.movieId());
  }
}
