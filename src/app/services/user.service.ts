import { HttpClient } from '@angular/common/http';
import {Injectable} from '@angular/core';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

@Injectable({
  providedIn:'root'
})
export class UserService {
  private api = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http:HttpClient){}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.api);
  }
}

