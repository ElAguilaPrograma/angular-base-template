import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, ButtonComponent],
  template: `
    <section class="min-h-full flex flex-col items-center justify-center gap-4 p-6 text-center">
      <p class="text-7xl font-bold text-brand-primary">404</p>
      <p class="text-brand-text-muted">La página que buscas no existe.</p>
      <app-button routerLink="/home" variant="outline">Volver al inicio</app-button>
    </section>
  `,
})
export class NotFound {}
