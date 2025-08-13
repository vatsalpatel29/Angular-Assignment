import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="nav">
      <div class="brand">NG Demo</div>
      <nav>
        <a routerLink="" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a>
        <a routerLink="api-data" routerLinkActive="active">API Data</a>
        <a routerLink="feedback" routerLinkActive="active">Feedback</a>
      </nav>
    </header>

    <main class="container">
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">© {{year}} Angular SPA Demo</footer>
  `,
  styles: [`
    .nav { display:flex; align-items:center; justify-content:space-between; padding:12px 18px; background:#111827; color:#fff; }
    .brand { font-weight:700; letter-spacing:.5px; }
    nav a { color:#cbd5e1; margin:0 10px; text-decoration:none; padding:6px 10px; border-radius:6px; }
    nav a.active, nav a:hover { background:#1f2937; color:#fff; }
    .container { padding:24px; max-width:960px; margin:0 auto; }
    .footer { text-align:center; padding:24px; color:#64748b; }
  `]
})
export class AppComponent {
  year = new Date().getFullYear();
}
