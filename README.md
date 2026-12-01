# Angular Base Template

Plantilla base extraída de **TicketsSystem.Client**: Angular 21 (standalone + signals), Tailwind v4, header + sidebar, tema claro/oscuro, breadcrumbs y rutas con guards.

```bash
npm install
npm start        # http://localhost:4200
```

## Estructura

```
src/
├── styles.css                     # Tailwind v4: tema, colores brand-*, dark mode
├── environments/                  # apiUrl dev / prod (fileReplacements en angular.json)
└── app/
    ├── app.routes.ts              # 3 grupos de rutas por layout
    ├── app.config.ts              # router + HttpClient (agrega tus interceptors aquí)
    ├── core/
    │   ├── config/nav.config.ts   # ★ menú del sidebar + nombre de la app
    │   ├── guards/                # authGuard, roleGuard(['Admin'])
    │   └── services/              # auth (stub), sidebar, dark-mode, breadcrumb
    ├── layout/
    │   ├── main-layout/           # sidebar + header (rutas privadas)
    │   ├── alt-layout/            # solo header (home, login)
    │   ├── error-layout/          # sin nada (403, 404)
    │   ├── header/                # breadcrumb + hamburguesa en móvil
    │   └── sidebar/               # menú filtrado por rol, toggle tema, logout
    ├── shared/components/         # button, icon-button, confirm-dialog
    ├── features/                  # páginas de ejemplo
    └── errors/                    # forbidden, not-found
```

## Cómo agregar una página

1. Crea el componente en `features/`.
2. Agrégalo como hijo del `MainLayout` en `app.routes.ts` con `data: { breadcrumb: 'Nombre' }`.
3. Si va en el menú, agrégalo a `NAV_ITEMS` en `nav.config.ts` (y registra el icono en `sidebar.ts`).
   Usa `roles: ['Admin']` para ocultarlo a otros roles y protege la ruta con `roleGuard`.

## Tailwind

La configuración está en `styles.css` (Tailwind v4 no usa `tailwind.config.js`).
Colores disponibles: `brand-primary`, `brand-secondary`, `brand-thirdary`, `brand-bg`,
`brand-surface`, `brand-text`, `brand-text-muted`, `brand-border`. Cambian solos con el modo oscuro.

## Pendiente al usarla

- `core/services/auth.service.ts` es un **stub** (guarda un usuario demo en localStorage).
  Conéctalo a tu API (`login`, `checkStatus$`, `logout`) y quita los botones demo de `login.ts`.
- Cambia `APP_BRAND` en `nav.config.ts` y el `<title>` en `index.html`.
