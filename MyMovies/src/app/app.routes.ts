import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'movies',
        loadComponent: () => import('./pages/movies-list-page/movies-list-page.component').then(m => m.MoviesListPage)
    },
    {
        path: 'movie/:movieId',
        loadComponent: () => import('./pages/movie-details-page/movie-details-page.component').then((m) => m.MovieDetailsPage),
    },
    {
        path: '**',
        redirectTo: 'movies'
    }
];