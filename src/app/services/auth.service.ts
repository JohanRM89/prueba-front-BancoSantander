import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environments';
import { LoginModel, LoginResponse } from '../models/user.models';
import { HttpClient } from '@angular/common/http';
import { AddClient } from '../models/client.models';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth/`;

  private isLoggedInSubject = new BehaviorSubject<any>(null);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();
  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  
  }

  login(data: LoginModel): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}login`, data).pipe(
      tap((response) => {
        this.setTokens(response.data.accessToken, response.data.refreshToken);
        this.setUser(response.data.user);
      })
    );
  }

  logout(): void {
    this.http.post(`${this.apiUrl}logout`, {}).subscribe();
    this.clearAuthData();
  }

  refreshToken(): Observable<{ accessToken: string; refreshToken: string }> {
    const refreshToken = this.getRefreshToken();
    return this.http
      .post<{ accessToken: string; refreshToken: string }>(`${this.apiUrl}refresh`, {
        refreshToken,
      })
      .pipe(
        tap((response) => {
          this.setTokens(response.accessToken, response.refreshToken);
        })
      );
  }
  private setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  private setUser(user: any): void {
    this.isLoggedInSubject.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  private loadUserFromStorage(): void {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.isLoggedInSubject.next(JSON.parse(user));
    }
  }
  private clearAuthData(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('currentUser');
    this.isLoggedInSubject.next(null);
  }
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  getUserRole(): string | null {
    const user = this.isLoggedInSubject.value;
    return user ? user.role : null;
  }
   getApiUrl(): string {
    return this.apiUrl;
  }

   addClient(data:AddClient): Observable<any>{
    return this.http.post<any>(`${this.apiUrl}create-client`,data);
  }
}
