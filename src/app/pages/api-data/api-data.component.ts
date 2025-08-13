import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Post } from '../../services/api.service';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="wrap">
      <header class="bar">
        <h2 class="title">API Data</h2>
        <button class="btn" (click)="refresh()" title="Refresh data">Refresh</button>
      </header>

      <div *ngIf="loading" class="info">Loading…</div>

      <div *ngIf="error" class="error">
        Failed to load data. 
        <button class="btn ghost" (click)="refresh()">Retry</button>
      </div>

      <ul *ngIf="!loading && !error && posts?.length; else empty" class="list">
        <li *ngFor="let p of posts" class="card">
          <div class="row">
            <div class="main">
              <h3 class="h3">{{ p.title }}</h3>
              <p class="body">{{ p.body }}</p>
            </div>
            <div class="meta">#{{ p.id }} · User {{ p.userId }}</div>
          </div>
        </li>
      </ul>

      <ng-template #empty>
        <div class="empty">No data yet. Click <b>Refresh</b> to load posts.</div>
      </ng-template>
    </section>
  `,
  styles: [`
    :host { --blue:#2563eb; --blue-600:#1d4ed8; --green:#10b981; --ink:#0f172a; --muted:#6b7280; }
    .wrap { max-width: 980px; margin: 48px auto; padding: 0 16px; }
    .bar { display:flex; align-items:baseline; gap:12px; margin-bottom:16px; }
    .title { font-size: 24px; margin:0; color: var(--ink); }
    .btn {
      margin-left:auto; border: 1px solid var(--blue);
      background: linear-gradient(180deg, rgba(37,99,235,.10), rgba(16,185,129,.10));
      color: var(--ink);
      border-radius: 10px; padding: 8px 12px; cursor:pointer;
      transition: background .2s ease, transform .1s ease;
    }
    .btn:hover { background: linear-gradient(180deg, rgba(37,99,235,.18), rgba(16,185,129,.18)); transform: translateY(-1px); }
    .btn.ghost { margin-left:8px; background:#fff; border-color: rgba(16,185,129,.6); }
    .info { color:#4b5563; margin:12px 0; }
    .error { color:#991b1b; background:#fee2e2; padding:10px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:8px; }
    .list { list-style:none; padding:0; margin:0; display:grid; gap:12px; }
    .card { border:1px solid rgba(37,99,235,.18); border-radius:12px; padding:14px; background:#fff; }
    .row { display:grid; grid-template-columns: 1fr auto; gap:12px; }
    .h3 { margin:0 0 6px 0; font-size:18px; color: var(--ink); }
    .body { margin:0; color:#4b5563; font-size:14px; line-height:1.55; }
    .meta { color:#64748b; font-size:12px; white-space:nowrap; align-self:start; }
    .empty {
      color:#475569; border:1px dashed rgba(16,185,129,.6);
      border-radius:12px; padding:24px; text-align:center;
      background: linear-gradient(180deg, rgba(16,185,129,.04), rgba(37,99,235,.04));
    }
  `]
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = false;
  error = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.error = false;
    this.api.getPosts(8).subscribe({
      next: (data) => { this.posts = data || []; this.loading = false; },
      error: () => { this.error = true; this.loading = false; }
    });
  }
}
