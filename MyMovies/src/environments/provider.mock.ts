import { Provider } from "@angular/core";
import { MoviesServiceMock } from "../app/ressources/movies/movies.service.mock";
import { MoviesService } from "../app/ressources/movies/movies.service";

export const ENVIRONMENT_PROVIDERS: Provider[] = [
    { provide: MoviesService, useClass: MoviesServiceMock }
];