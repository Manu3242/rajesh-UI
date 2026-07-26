import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <nav class="topbar">
      <a class="brand" routerLink="/">
        <span class="brand-mark"><mat-icon>directions_car</mat-icon></span>
        <span>
          <strong>Rajesh Morters</strong>
          <small>Used Vehicle Marketplace</small>
        </span>
      </a>
      <div class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a routerLink="/vehicles" routerLinkActive="active">Vehicles</a>
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/contact" routerLinkActive="active">Contact</a>
      </div>
      <div class="nav-actions">
        <a class="ghost" routerLink="/login">Login</a>
        <a class="btn-primary" routerLink="/vehicles">Explore Cars</a>
      </div>
    </nav>
  `,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {}
