import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {

  users: any[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    const token = localStorage.getItem('token');
    this.auth.getUsers(token).subscribe({
      next: (res: any) => {
        console.log(res);
        this.users = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}