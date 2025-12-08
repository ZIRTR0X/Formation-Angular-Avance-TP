import { Routes } from '@angular/router';
import { MoviesListPage } from './pages/movies-list-page/movies-list-page.component';

export const routes: Routes = [
    {
        path: 'movies',
        loadComponent: () => import('./pages/movies-list-page/movies-list-page.component').then(m => m.MoviesListPage)
    },
    {
        path: '**',
        redirectTo: 'movies'
    }
];
