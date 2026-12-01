import { Injectable, inject, signal } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, startWith } from 'rxjs';
import { NAV_ITEMS } from '../config/nav.config';

export interface BreadcrumbItem {
  label: string;
  url: string;
  isActive: boolean;
}

/**
 * Breadcrumb por "rastro visitado": al entrar a una ruta del sidebar el rastro se reinicia;
 * al navegar a rutas hijas (detalle, edición...) se van agregando.
 * La etiqueta sale de `data: { breadcrumb: '...' }` en app.routes.ts.
 */
@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  private router = inject(Router);
  readonly breadcrumbs = signal<BreadcrumbItem[]>([]);
  private visitedTrail: BreadcrumbItem[] = [];
  private readonly sidebarRootUrls = new Set(NAV_ITEMS.map((item) => item.route));

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        startWith(null)
      )
      .subscribe(() => this.updateTrail());
  }

  goBack(fallbackUrl: string = NAV_ITEMS[0]?.route ?? '/'): void {
    const trail = this.breadcrumbs();
    const previous = trail.length > 1 ? trail[trail.length - 2].url : fallbackUrl;
    this.router.navigateByUrl(previous);
  }

  private updateTrail(): void {
    const currentUrl = this.normalizeUrl(this.router.url);
    const currentLabel = this.getActiveLabel(this.router.routerState.snapshot.root);

    if (!currentLabel) {
      this.visitedTrail = [];
      this.breadcrumbs.set([]);
      return;
    }

    if (this.sidebarRootUrls.has(currentUrl)) {
      this.visitedTrail = [{ label: currentLabel, url: currentUrl, isActive: true }];
      this.breadcrumbs.set(this.visitedTrail);
      return;
    }

    const existingIndex = this.visitedTrail.findIndex((item) => item.url === currentUrl);
    if (existingIndex >= 0) {
      this.visitedTrail = this.visitedTrail.slice(0, existingIndex + 1);
    } else {
      this.visitedTrail.push({ label: currentLabel, url: currentUrl, isActive: false });
    }

    this.breadcrumbs.set(
      this.visitedTrail.map((item, index) => ({
        ...item,
        isActive: index === this.visitedTrail.length - 1,
      }))
    );
  }

  private getActiveLabel(snapshot: ActivatedRouteSnapshot): string | null {
    let current: ActivatedRouteSnapshot | null = snapshot;
    let latest: string | null = null;
    while (current) {
      const label = current.data?.['breadcrumb'];
      if (typeof label === 'string' && label.trim().length > 0) {
        latest = label;
      }
      current = current.firstChild ?? null;
    }
    return latest;
  }

  private normalizeUrl(url: string): string {
    const clean = url.split('?')[0].split('#')[0];
    return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
  }
}
