import { Routes } from '@angular/router';

// Components
import { LoginComponent } from './Components/login/login';
import { RegistrationComponent } from './Components/register/register';
import { LayoutComponent } from './Components/layout/layout';
import { Dashboard1Component } from './Components/dashboard1/dashboard1';
import { AppointmentsComponent } from './Components/appointments/appointments';
import { RouterModule } from '@angular/router';
import { ConsultationsComponent } from './Components/consultations/consultations';
import { OnlineconsultationsComponent } from './Components/onlineconsultations/onlineconsultations';
import { OptionsComponent } from './Components/options/options';
import { PatientDetailsComponent } from './Components/patientdetails/patientdetails';
import { ViewComponent } from './Components/view/view';

export const routes: Routes = [

  // =====================
  // AUTH PAGES (no sidebar)
  // =====================
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login'
  },
  {
    path: 'register',
    component: RegistrationComponent,
    title: 'Register'
  },

  // =====================
  // MAIN LAYOUT (with sidebar)
  // =====================
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard1',
        pathMatch: 'full'
<<<<<<< HEAD
      },
      {
        path: 'dashboard1',
        component: Dashboard1Component,
        title: 'Dashboard'
      },
      {
        path: 'appointments',
        component: AppointmentsComponent,
        title: 'Appointments'
      },
      {
        path: 'consultations',
        component: ConsultationsComponent,
        title: 'Consultations'
      },
     {
        path: 'online-consultations',
        component: OnlineconsultationsComponent,
        title: 'Online-Consultations'
      },
      {
        path: 'options',
        component: OptionsComponent,
        title: 'Options'
      },
       {
        path: 'patientdetails',
        component: PatientDetailsComponent,
        title: 'PatientDetails'
      },
       {
        path: 'view',
        component: ViewComponent ,
        title: 'View'
      }
    ]
  },
=======
    },
    {  
        path: 'login',
        component: LoginComponent
    },
    { 
        path: 'register', 
        component: RegistrationComponent 
    },
    { 
        path: '',
        redirectTo: '/register',
        pathMatch: 'full'
    
    }, 
    
    {
        path: 'layout',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboard1',
                component: Dashboard1Component,
                title: 'Dashboard 1'
            },
          
        ]
    }
>>>>>>> a817414ccbad127dde9634d2fc68672f1eb928fa

  // =====================
  // FALLBACK (404)
  // =====================
  {
    path: '**',
    redirectTo: 'dashboard1'
  }
];
