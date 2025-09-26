import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { User } from 'src/app/models/user';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private localApiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  randomNames = ['John', 'Doe', 'Jane', 'Smith', 'Alice', 'Brown', 'Bob', 'White', 'Charlie', 'Black'];
  generateRandomUsername() {
    return this.randomNames[Math.floor(Math.random() * this.randomNames.length)];
  }
  createUser(user: User): Observable<User> {
    user.username = this.generateRandomUsername();
    return this.http.post<User>(`${this.localApiUrl}/users`, user);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.localApiUrl}/users`).pipe(
      map((response: any[]) =>
        response.map((user) =>
          new User(user.id, user.username, user.email, user.gender, user.password)
        )
      )
    );
  }

  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User[]>(`${this.localApiUrl}/users`).pipe(
      map((users: User[]) => {
        const user = users.find((user) => user.email === email);
        if (!user) {
          throw new Error('User not found');
        }
        return user;
      }),
      catchError((error: any) => {
        return throwError(() => error.message);
      })
    );
  }
}