import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ILogin } from '../interfaces/login.interface';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  RUTA_API = 'https://localhost:7208/api/Login/Login';
  constructor(private http: HttpClient) {}

  login(login: ILogin): Observable<ILogin> {
    return this.http.post<ILogin>(`${this.RUTA_API}`, login).pipe(
      tap((usuario: ILogin) => {
        this.carga_variable(usuario);
      }),
    );
  }

  carga_variable(usuario: ILogin) {
    localStorage.setItem('nombre', usuario.nombres);
    localStorage.setItem('email', usuario.email);
    localStorage.setItem('id', usuario.id.toString());
  }

  logout() {
    localStorage.removeItem('nombre');
    localStorage.removeItem('email');
    localStorage.removeItem('id');
  }
}
