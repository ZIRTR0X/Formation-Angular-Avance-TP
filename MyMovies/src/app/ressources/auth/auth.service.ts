import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { createClient } from '@supabase/supabase-js';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { environment } from '../../../environments/environments';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly router = inject(Router);

  async signIn(email: string, password: string): Promise<void> {
    const supabase = createClient(environment.apiUrl, environment.apiKey);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('Erreur:', error.message);
      return;
    }

    if (data.session) {
      this.storeTokens(data.session.access_token, data.session.refresh_token);
      this.router.navigate(['/movies']);
    }
  }

  storeTokens(accessToken: string, refreshToken: string): void {
    const jwtPayload: JwtPayload = jwtDecode(accessToken);

    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
    localStorage.setItem('token_expiration', jwtPayload.exp?.toString() ?? '');
  }

  getToken(tokenName: string): string | null {
    return localStorage.getItem(tokenName);
  }

  logout(): void {
    const supabase = createClient(environment.apiUrl, environment.apiKey);
    supabase.auth.signOut();

    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('token_expiration');
    this.router.navigate(['/login']);
  }

  refreshToken(): Observable<string> {
    const supabase = createClient(environment.apiUrl, environment.apiKey);
    const refreshToken = this.getToken('refresh_token');


    if(!refreshToken) {
      throw new Error('No refresh token available');
    }


    return from(supabase.auth.refreshSession({
      refresh_token: refreshToken
    }).then(({ data, error }) => {
      if (error) {
        throw new Error('Failed to refresh token: ' + error.message);
      }

      if(data.session) {
        this.storeTokens(data.session.access_token, data.session.refresh_token);
        return data.session.access_token;
      }

      throw new Error('No session data available');
    }));
  }
}
