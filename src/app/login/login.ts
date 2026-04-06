import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';     // ✅ for ngModel
import { CommonModule } from '@angular/common';   // ✅ for *ngIf
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true, // ✅ VERY IMPORTANT
  imports: [FormsModule, CommonModule], // ✅ ADD THIS
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username = '';
  password = '';
  errorMessage = '';


  constructor(private authService: AuthService, private router: Router) {}

  

  onSubmit() {
    const payload = { username: this.username, password: this.password };

    this.authService.login(payload).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);  // save token
        this.router.navigate(['/dashboard']);     // redirect
      },
      error: () => this.errorMessage = 'Invalid credentials'
    });
  }
}