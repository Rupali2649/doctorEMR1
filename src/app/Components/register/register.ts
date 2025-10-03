import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
<<<<<<< HEAD
import { UserService, User } from '../../Services/user';
=======
import { UserService, User } from '../../services/user.service';
>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegistrationComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private userService: UserService) {
    this.registerForm = this.fb.group({
      fullname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
<<<<<<< HEAD
      confirmPassword:  ['', [Validators.required]],
      contact: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
    
  }

 
=======
      confirmPassword: ['', [Validators.required]],
      contact: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa
  save(): void {
    // if (this.registerForm.valid) {
      const { fullname, email, contact } = this.registerForm.value;
      const user: User = { fullname, email, contact };
      this.userService.addUser(user);
      this.router.navigate(['layout/dashboard1']);
      alert('User registered successfully');
    // } else {
    //   this.validate();
    // }
  }
<<<<<<< HEAD
=======

  validate(): void {
    Object.values(this.registerForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }
>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa

  validate(): void {
    Object.values(this.registerForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }
  goToLogin() {
    this.router.navigate(['/login']);
  }
<<<<<<< HEAD

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

=======
>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa
}
