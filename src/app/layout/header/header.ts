import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroArrowRightEndOnRectangle,
  heroBars3,
  heroMoon,
  heroQuestionMarkCircle,
  heroSun,
} from '@ng-icons/heroicons/outline';
import { IconButton } from '../../shared/components/icon-button/icon-button';
import { AuthService } from '../../core/services/auth.service';
import { DarkModeService } from '../../core/services/dark-mode.service';
import { BreadcrumbService } from '../../core/services/breadcrumb.service';
import { SidebarService } from '../../core/services/sidebar.service';
import { APP_BRAND } from '../../core/config/nav.config';

@Component({
  selector: 'app-header',
  imports: [IconButton, RouterLink, NgClass, NgIcon],
  viewProviders: [
    provideIcons({ heroArrowRightEndOnRectangle, heroBars3, heroMoon, heroSun, heroQuestionMarkCircle }),
  ],
  templateUrl: './header.html',
})
export class Header {
  public darkModeService = inject(DarkModeService);
  public authService = inject(AuthService);
  public breadcrumbService = inject(BreadcrumbService);
  public sidebarService = inject(SidebarService);
  private router = inject(Router);

  readonly brand = APP_BRAND;

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      startWith(null),
      map(() => this.router.url.split('?')[0])
    ),
    { initialValue: this.router.url }
  );

  readonly isLoginRoute = computed(() => this.url() === '/login');
  readonly isHomeRoute = computed(() => this.url() === '/home');
  /** Header "de app" (breadcrumb + hamburguesa) solo dentro del MainLayout */
  readonly isAppHeader = computed(() => this.authService.isLoggedIn() && !this.isHomeRoute() && !this.isLoginRoute());
}
