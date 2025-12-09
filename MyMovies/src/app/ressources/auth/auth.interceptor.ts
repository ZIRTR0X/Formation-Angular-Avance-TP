import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { inject, signal, Type } from "@angular/core";
import { AuthService } from "./auth.service";
import { environment } from "../../../environments/environments";
import { BehaviorSubject, catchError, filter, Observable, switchMap, take, throwError } from "rxjs";


export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);

    const excludedUrls = ['/login'];
    if (excludedUrls.some(url => req.url.includes(url))) {
        return next(req);
    }

    const accesToken = authService.getToken('access_token');

    let authReq = req;
    if (accesToken) {
        authReq = addToken(req, accesToken);
    }

    return next(authReq).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status === 401) {
                return handle401Error(authReq, next, authService);
            }
            return throwError(() => error);
        })
    );

}

let isRefreshing = signal(false);
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

function handle401Error(req: HttpRequest<unknown>, next: HttpHandlerFn, authService: AuthService): Observable<HttpEvent<unknown>> {
    if(!isRefreshing()) {
        isRefreshing.set(true);
        refreshTokenSubject.next(null);
        
        return authService.refreshToken().pipe(
            switchMap((newToken) => {
                isRefreshing.set(false);

                if(!newToken) {
                    authService.logout();
                    return throwError(() => new Error('Refresh token failed'));
                }
                refreshTokenSubject.next(newToken);
                return next(addToken(req, newToken));
            }),
            catchError((err) => {
                isRefreshing.set(false);
                authService.logout();
                return throwError(() => err);
            })
        )
    }
    else{
        return refreshTokenSubject.pipe(
            filter(token => token !== null),
            take(1),
            switchMap((token) => next(addToken(req, token!)))
        );
    }

}

function addToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown>   {
    return req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            ApiKey: environment.apiKey
        }
    });   
    
}