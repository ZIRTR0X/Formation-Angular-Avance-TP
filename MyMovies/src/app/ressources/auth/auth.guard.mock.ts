import { CanActivateFn } from "@angular/router";
import { AuthService } from "./auth.service";
import { inject } from "@angular/core";

export const AuthGuardMock: CanActivateFn = () => {
    const authService = inject(AuthService);
    const accessToken = "eyJhbGciOiJIUzI1NiIsImtpZCI6Ik9ockFPRHpjb3JiMGJ4N2QiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL215amN0d29hamhlcmRqcnN5d3dwLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiI1YzQ2MDA1MS00MWIyLTRkY2ItYmQxNC1mNWE5YmJmNjgwMWIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxODUzMTgzMjA3LCJpYXQiOjE3NTI1Nzg0MDcsImVtYWlsIjoianVsaWVuLnRoZW1lQGFjY2VudHVyZS5jb20iLCJwaG9uZSI6IiIsImFwcF9tZXRhZGF0YSI6eyJwcm92aWRlciI6ImVtYWlsIiwicHJvdmlkZXJzIjpbImVtYWlsIl19LCJ1c2VyX21ldGFkYXRhIjp7ImVtYWlsX3ZlcmlmaWVkIjp0cnVlfSwicm9sZSI6ImF1dGhlbnRpY2F0ZWQiLCJhYWwiOiJhYWwxIiwiYW1yIjpbeyJtZXRob2QiOiJwYXNzd29yZCIsInRpbWVzdGFtcCI6MTc1MjU3ODQwN31dLCJzZXNzaW9uX2lkIjoiNTM0Yzk2YWUtZDNhOC00N2IyLWI1MmItOWY5YWY5YWZjYzA1IiwiaXNfYW5vbnltb3VzIjpmYWxzZX0.R6FAqMCAnP7YZG212phl8BryGrdiJfziXWGB1rN7ZrU";
    const refreshToken = "to_replace";

    authService.storeTokens(accessToken, refreshToken);

    return true;
};