import { Component } from '@angular/core';
import { Sidebar } from "../sidebar/sidebar";

import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
 
  templateUrl: './layout.html',
  styleUrl: './layout.css',
  imports: [Header, Sidebar, Footer,  RouterOutlet]
})
export class LayoutComponent {

}
