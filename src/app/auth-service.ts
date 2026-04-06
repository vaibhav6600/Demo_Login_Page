import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  baseUrl = 'http://192.168.1.100:92/api/';

  constructor(private http: HttpClient) {}

  login(payload: any) {
    return this.http.post(this.baseUrl + 'auth/login', payload);
  }

  getUsers(token: string | null) {
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
    return this.http.get(this.baseUrl + 'auth/users', { headers });
  }
}