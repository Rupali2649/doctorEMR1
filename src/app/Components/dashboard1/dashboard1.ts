<<<<<<< HEAD
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-dashboard1',
  imports: [RouterModule],
=======
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserService, User } from '../../services/user.service';
@Component({
  selector: 'app-dashboard1',
  imports: [CommonModule],
  standalone: true,
>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa
  templateUrl: './dashboard1.html',
  styleUrl: './dashboard1.css'
})
export class Dashboard1Component implements OnInit {
  users: User[] = [];

  constructor(private router: Router, private userService: UserService) {}

  ngOnInit() {
    this.users = this.userService.getUsers();
  }

  gotoRegister() {
    this.router.navigate(['/register']);
  }
}
