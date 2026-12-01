import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: `
    <h2 class="text-2xl font-bold mb-4">Dashboard</h2>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      @for (n of [1, 2, 3]; track n) {
        <div class="bg-brand-surface border border-brand-border rounded-2xl p-6 shadow-sm">
          <p class="text-sm text-brand-text-muted">Card {{ n }}</p>
          <p class="text-3xl font-bold text-brand-primary">--</p>
        </div>
      }
    </div>
  `,
})
export class Dashboard {}
