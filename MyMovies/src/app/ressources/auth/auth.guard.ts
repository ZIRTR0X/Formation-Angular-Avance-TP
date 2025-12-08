import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./auth.service";

export const AuthGuard: CanActivateFn = () => {
    const router = inject(Router)
    const authService = inject(AuthService);
    const access_token: string | null = authService.getToken('access_token');
    const token_expiration = authService.getToken('token_expiration');
    const dateNow = Date.now()/1000;

    if(!token_expiration || !access_token || parseInt(token_expiration) < dateNow) {
        router.navigate(["/login"])

        return false;
    }

    return true;

};
