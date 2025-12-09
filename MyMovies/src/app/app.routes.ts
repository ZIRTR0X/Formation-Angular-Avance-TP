import { Routes } from '@angular/router';
import { AuthGuard } from './ressources/auth/auth.guard';

export const routes: Routes = [
    {
        path: 'movies',
        loadComponent: () => import('./pages/movies-list-page/movies-list-page.component').then(m => m.MoviesListPage),
        canActivate: [AuthGuard],
    },
    {
        path: 'movie/:movieId',
        loadComponent: () => import('./pages/movie-details-page/movie-details-page.component').then((m) => m.MovieDetailsPage),
        canActivate: [AuthGuard],
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    },
    {
        path: "users",
        loadComponent: () => import('./pages/users/users.component').then(m => m.UsersComponent),
        canActivate: [AuthGuard],
    },
    {
        path: '**',
        redirectTo: 'movies'
    },
];
