import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-alt-layout',
  imports: [RouterOutlet, Header],
  template: `
    <div class="flex flex-col h-screen bg-slate-200 dark:bg-slate-950/10">
      <app-header />
      <main class="flex-1 min-h-0 overflow-auto">
        <router-outlet />
      </main>
    </div>
  `,
})
export class AltLayout {}
