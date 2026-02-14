import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  frmLogin: FormGroup;
  errorMensaje: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.frmLogin = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Contrasenia: ['', Validators.required]
    });
  }

  ingresar() {
    if (this.frmLogin.invalid) {
      return;
    }

    this.authService.login(this.frmLogin.value).subscribe({
      next: (response) => {
        
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMensaje = 'Credenciales incorrectas';
      }
    });
  }
}
