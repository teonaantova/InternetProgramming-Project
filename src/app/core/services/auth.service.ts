import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly HARDCODED_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
  };

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    if (username === this.HARDCODED_CREDENTIALS.username && 
        password === this.HARDCODED_CREDENTIALS.password) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('username', username);
      this.isAuthenticatedSubject.next(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  private hasToken(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true';
  }
}
