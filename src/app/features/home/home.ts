import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ButtonComponent],
  template: `
    <section class="max-w-3xl mx-auto px-6 py-20 text-center flex flex-col items-center gap-6">
      <h2 class="text-4xl font-bold">Landing / Home</h2>
      <p class="text-brand-text-muted">Página pública que usa el AltLayout (solo header).</p>
      <app-button routerLink="/login">Get started</app-button>
    </section>
  `,
})
export class Home {}
