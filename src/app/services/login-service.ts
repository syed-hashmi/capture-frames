import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  /**
   *
   */
  constructor(private http: HttpClient) {
  }

  login(loginObj : LoginModel): Observable <boolean>{
    return this.http.post<boolean>("", loginObj); 
  }

}
