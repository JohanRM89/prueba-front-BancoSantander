import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StatusResponse } from '../../models/client.models';
@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.errorMessage = '';
    const sendData = {
      username: this.username,
      password: this.password,
    };
    this.authService.login(sendData).subscribe({
      next: (data: StatusResponse) => {
        if(data.status === 200){
          this.router.navigate(['/dashboard']);
        }
      },
      error:(err:any)=>{
        this.errorMessage = err.error.message
      }
    });

  }
}
