import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DarkModeService {
  private document = inject(DOCUMENT);
  readonly isDark = signal(false);

  constructor() {
    const saved = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.apply(saved === 'dark' || (!saved && systemPrefersDark));
  }

  toggleTheme(): void {
    this.apply(!this.isDark());
  }

  private apply(dark: boolean): void {
    this.document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    this.isDark.set(dark);
  }
}
