export interface NavItem {
  label: string;
  route: string;
  /** Nombre del icono de @ng-icons/heroicons (regístralo en sidebar.ts) */
  icon: string;
  /** Si se omite, lo ve cualquier usuario autenticado */
  roles?: string[];
}

/**
 * Única fuente de verdad del menú lateral.
 * El sidebar lo pinta y el breadcrumb lo usa para saber qué rutas son "raíz".
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', route: '/dashboard', icon: 'heroChartBar' },
  { label: 'Settings', route: '/settings', icon: 'heroCog6Tooth', roles: ['Admin'] },
];

export const APP_BRAND = {
  name: 'My App',
  subtitle: 'El Aguila Programa',
  tagline: 'Base template',
};
