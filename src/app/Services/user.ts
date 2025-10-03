import { Injectable } from '@angular/core';

export interface User {
  fullname: string;
  email: string;
  contact: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private users: User[] = [];

  addUser(user: User) {
    this.users.push(user);
  }

  getUsers(): User[] {
    return this.users;
  }
}
