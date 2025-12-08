import { Provider } from "@angular/core";
import { MoviesServiceMock } from "../app/ressources/movies/movies.service.mock";
import { MoviesService } from "../app/ressources/movies/movies.service";
import { AuthGuard } from "../app/ressources/auth/auth.guard";
import { AuthGuardMock } from "../app/ressources/auth/auth.guard.mock";

export const ENVIRONMENT_PROVIDERS: Provider[] = [
    { provide: MoviesService, useClass: MoviesServiceMock },
    { provide: AuthGuard, useValue: AuthGuardMock}
];