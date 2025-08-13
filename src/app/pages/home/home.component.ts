import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap">
      <header class="head">
        <h1 class="title">Welcome</h1>
        <p class="sub">Navigate between API data and a simple feedback form.</p>
      </header>

      <nav class="grid">
        <a routerLink="/api" class="card">
          <div class="card-icon" aria-hidden="true">📦</div>
          <div class="card-title">API Data</div>
          <div class="card-sub">View items fetched from a public API.</div>
        </a>

        <a routerLink="/feedback" class="card">
          <div class="card-icon" aria-hidden="true">✍️</div>
          <div class="card-title">Feedback</div>
          <div class="card-sub">Share thoughts in a minimal form.</div>
        </a>
      </nav>

      <footer class="foot">Tip: use the top navigation to switch pages.</footer>
    </section>
  `,
  styles: [`
    :host { --blue:#2563eb; --blue-600:#1d4ed8; --green:#10b981; --ink:#0f172a; --muted:#6b7280; }
    .wrap { max-width: 860px; margin: 48px auto; padding: 0 16px; }
    .head { text-align: center; margin-bottom: 28px; }
    .title { font-size: 32px; line-height: 1.2; margin: 0; color: var(--ink); }
    .sub { color: var(--muted); margin-top: 8px; }
    .grid {
      border: 1px solid rgba(16,185,129,.25);
      background: linear-gradient(180deg, rgba(37,99,235,.03), rgba(16,185,129,.03));
      border-radius: 14px;
      padding: 20px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }
    .card {
      text-decoration: none;
      color: inherit;
      border: 1px solid rgba(37,99,235,.15);
      border-radius: 12px;
      padding: 16px;
      display: grid;
      gap: 6px;
      transition: box-shadow .2s ease, transform .1s ease, border-color .2s ease;
      background:#fff;
    }
    .card:hover { box-shadow: 0 8px 22px rgba(37,99,235,.10); transform: translateY(-1px); border-color: var(--blue); }
    .card-icon { font-size: 22px; }
    .card-title { font-weight: 700; color: var(--ink); }
    .card-sub { color: var(--muted); }
    .foot { text-align: center; color: #9aa0a6; margin-top: 24px; font-size: 12px; }
  `]
})
export class HomeComponent {}
