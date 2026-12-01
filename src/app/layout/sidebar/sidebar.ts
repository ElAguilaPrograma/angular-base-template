import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroArrowRightStartOnRectangle,
  heroChartBar,
  heroCog6Tooth,
  heroHome,
  heroMoon,
  heroShieldCheck,
  heroSun,
} from '@ng-icons/heroicons/outline';
import { AuthService } from '../../core/services/auth.service';
import { DarkModeService } from '../../core/services/dark-mode.service';
import { SidebarService } from '../../core/services/sidebar.service';
import { APP_BRAND, NAV_ITEMS } from '../../core/config/nav.config';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { IconButton } from '../../shared/components/icon-button/icon-button';
import { ConfirmDialog } from '../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-sidebar',
  imports: [NgIcon, IconButton, ConfirmDialog, ButtonComponent, RouterLink, RouterLinkActive],
  viewProviders: [
    // Registra aquí cualquier icono nuevo que uses en NAV_ITEMS
    provideIcons({
      heroShieldCheck,
      heroChartBar,
      heroCog6Tooth,
      heroHome,
      heroArrowRightStartOnRectangle,
      heroMoon,
      heroSun,
    }),
  ],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  public authService = inject(AuthService);
  public darkModeService = inject(DarkModeService);
  public sidebarService = inject(SidebarService);

  readonly brand = APP_BRAND;
  readonly showConfirmDialog = signal(false);
  readonly user = this.authService.currentUser;

  readonly navItems = computed(() => {
    const role = this.authService.userRole();
    return NAV_ITEMS.filter((item) => !item.roles || item.roles.includes(role));
  });

  readonly avatarUrl = computed(() => {
    const name = encodeURIComponent(this.user()?.fullName ?? 'User');
    return `https://ui-avatars.com/api/?name=${name}&background=FFD4B8&color=000`;
  });

  handleConfirm(): void {
    this.showConfirmDialog.set(false);
    this.authService.logout();
  }
}
