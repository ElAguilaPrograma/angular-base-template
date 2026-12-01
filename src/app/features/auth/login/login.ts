import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-login',
  imports: [ButtonComponent],
  template: `
    <section class="min-h-full flex items-center justify-center p-6">
      <div class="w-full max-w-sm bg-brand-surface border border-brand-border rounded-2xl shadow-xl p-8 flex flex-col gap-4">
        <h2 class="text-2xl font-bold">Login</h2>
        <p class="text-sm text-brand-text-muted">Demo: reemplaza con tu formulario real.</p>
        <app-button [fullWidth]="true" (click)="loginAs('Admin')">Entrar como Admin</app-button>
        <app-button [fullWidth]="true" variant="outline" (click)="loginAs('User')">Entrar como User</app-button>
      </div>
    </section>
  `,
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  loginAs(role: string): void {
    this.auth.login({ fullName: `Demo ${role}`, role }).subscribe(() => this.router.navigate(['/dashboard']));
  }
}
