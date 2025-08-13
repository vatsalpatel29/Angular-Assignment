import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="wrap">
      <header class="head">
        <h2 class="title">Feedback</h2>
        <p class="sub">Minimal form with clear validation.</p>
      </header>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form" novalidate>
        <label class="field">
          <span class="label">Name</span>
          <input type="text" formControlName="name" placeholder="Your name" class="control" />
          <small class="hint" *ngIf="submitted && c['name']?.errors">
            <span *ngIf="c['name']?.errors?.['required']">Name is required.</span>
            <span *ngIf="c['name']?.errors?.['minlength']">Min 2 characters.</span>
          </small>
        </label>

        <label class="field">
          <span class="label">Email</span>
          <input type="email" formControlName="email" placeholder="you@example.com" class="control" />
          <small class="hint" *ngIf="submitted && c['email']?.errors">
            <span *ngIf="c['email']?.errors?.['required']">Email is required.</span>
            <span *ngIf="c['email']?.errors?.['email']">Enter a valid email.</span>
          </small>
        </label>

        <label class="field">
          <span class="label">Message</span>
          <textarea rows="5" formControlName="message" placeholder="Share your thoughts…" class="control textarea"></textarea>
          <small class="hint" *ngIf="submitted && c['message']?.errors">
            <span *ngIf="c['message']?.errors?.['required']">Message is required.</span>
            <span *ngIf="c['message']?.errors?.['minlength']">Min 10 characters.</span>
          </small>
        </label>

        <div class="actions">
          <button type="submit" [disabled]="form.invalid" class="btn primary">Submit</button>
          <button type="button" (click)="onReset()" class="btn">Reset</button>
        </div>

        <p class="success" *ngIf="success">Thanks! Your feedback was recorded (locally).</p>
      </form>
    </section>
  `,
  styles: [`
    :host { --blue:#2563eb; --blue-600:#1d4ed8; --green:#10b981; --ink:#0f172a; --muted:#6b7280; }
    .wrap { max-width: 680px; margin: 48px auto; padding: 0 16px; }
    .head { text-align:center; margin-bottom: 18px; }
    .title { margin: 0; font-size: 24px; line-height: 1.2; color: var(--ink); }
    .sub { margin: 6px 0 0; color: var(--muted); }
    .form {
      background: #fff;
      border: 1px solid rgba(16,185,129,.35);
      background-image: linear-gradient(180deg, rgba(37,99,235,.03), rgba(16,185,129,.03));
      border-radius: 14px; padding: 20px;
    }
    .field { display:grid; gap:6px; margin-bottom:14px; }
    .label { font-weight:600; color: var(--ink); }
    .control {
      padding:10px 12px; border:1px solid rgba(37,99,235,.35); border-radius:10px; outline:none; background:#fff;
      transition: border-color .15s ease, box-shadow .15s ease;
    }
    .control:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,.15); }
    .textarea { resize: vertical; }
    .hint { color:#b91c1c; font-size:.9rem; }
    .actions { display:flex; gap:10px; margin-top:6px; }
    .btn {
      border: 1px solid var(--green); background: linear-gradient(180deg, rgba(16,185,129,.12), rgba(37,99,235,.12));
      color: var(--ink); border-radius:10px; padding:10px 14px; cursor:pointer;
      transition: background .2s ease, transform .1s ease;
    }
    .btn:hover { background: linear-gradient(180deg, rgba(16,185,129,.18), rgba(37,99,235,.18)); transform: translateY(-1px); }
    .btn.primary { border-color: var(--blue-600); background: linear-gradient(180deg, rgba(37,99,235,.18), rgba(16,185,129,.18)); color:#0b1220; }
    .btn.primary:disabled { opacity:.6; cursor:not-allowed; }
    .success { color:#065f46; background:#d1fae5; padding:10px; border-radius:10px; margin-top:12px; }
  `]
})
export class FeedbackComponent {
  submitted = false;
  success = false;
  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  get c() { return this.form.controls; }

  onSubmit(): void {
    this.submitted = true;
    this.success = false;
    if (this.form.invalid) return;

    // No behavior change beyond UI
    console.log('Feedback:', this.form.value);

    this.success = true;
    this.form.reset();
    this.submitted = false;
  }

  onReset(): void {
    this.form.reset();
    this.submitted = false;
    this.success = false;
  }
}
