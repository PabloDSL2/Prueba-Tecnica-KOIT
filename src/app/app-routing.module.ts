import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard, guestGuard } from './features/auth/auth.guard';

// Una ruta por feature; cada módulo se descarga solo cuando se visita.
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inventario' },
  {
    path: 'login',
    title: 'Iniciar sesión',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'registro',
    title: 'Alta de producto',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/product-registration/product-registration.module').then(
        (m) => m.ProductRegistrationModule,
      ),
  },
  {
    path: 'inventario',
    title: 'Inventario',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/product-table/product-table.module').then((m) => m.ProductTableModule),
  },
  { path: '**', redirectTo: 'inventario' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
