import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DarkModeService } from '../../core/services/dark-mode.service';

@Component({
  selector: 'app-error-layout',
  imports: [RouterOutlet],
  template: `
    <div class="flex flex-col h-screen bg-brand-bg">
      <main class="flex-1 min-h-0 overflow-auto">
        <router-outlet />
      </main>
    </div>
  `,
})
export class ErrorLayout {
  // Se inyecta para que el tema se aplique aunque se entre directo a una página de error
  private darkMode = inject(DarkModeService);
}
