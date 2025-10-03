import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { ReactiveFormsModule, FormsModule } from '@angular/forms';  // ✅ import this
// import { HttpClient } from '@angular/common/http';



@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'] // corrected property name
})
<<<<<<< HEAD
export class LoginComponent  {
  constructor(private router: Router) { }
 onLogin() {
  this.router.navigate(['/dashboard1']);
}



  // goToLogin() {
  //   this.router.navigate(['/dashboard1']);
  // }

//   goToRegistration() {
//     this.router.navigate(['/register']);
//   }
//   async goToNextPage(): Promise<void> {
//   console.log('➡️ Next button clicked');

//   const user = this.loginForm.get('email')?.value;
//   const pass = this.loginForm.get('password')?.value;

//   console.log('Email:', user, 'Password:', pass);

//   try {
//     const response = await fetch('http://localhost:8080/login', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ username: user, password: pass }),
//     });
//     window.location.href = '/dashboard';
//     if (!response.ok) {
//       // redirect to dashboard
//       this.router.navigate(['/dashboard']);
//     }

//     const data = await response.json();
//     console.log('✅ Login success:', data);


//   } catch (error) {
//     this.router.navigate(['/dashboard']);
//     console.error('❌ Login failed:', error);
//   }
// }



//     ngOnInit(): void {
//       // ✅ initialize form
//       this.loginForm = this.fb.group({
//         email: ['', [Validators.required, Validators.email]],
//         password: ['', [Validators.required, Validators.minLength(6)]]
//       });
//     }




//     loginForm!: FormGroup;
//     submitted = false;
//     loading = false;
//     errorMessage = '';

//     constructor(
//       private fb: FormBuilder,

//       private router: Router
//     ) { }


//   // Easy access for form controls
//   get f() {
//       return this.loginForm.controls;
//     }


//   }
}
=======
export class LoginComponent implements OnInit {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa

  ngOnInit(): void {
    // Any initialization logic can go here
  }

  onSubmit(): void {
    
    this.router.navigate(['layout/dashboard1']);
    if (this.loginForm.valid) {
      // Simulate login success and navigate to dashboard
      
    } else {
      // Optionally show validation errors
      this.loginForm.markAllAsTouched();
    }
  }
}