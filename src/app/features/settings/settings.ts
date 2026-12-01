import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  template: `
    <h2 class="text-2xl font-bold mb-2">Settings</h2>
    <p class="text-brand-text-muted">Ruta protegida con roleGuard(['Admin']).</p>
  `,
})
export class Settings {}
