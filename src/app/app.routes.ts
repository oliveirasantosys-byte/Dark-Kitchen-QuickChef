import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home',         loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'login',        loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'cadastro',     loadComponent: () => import('./pages/cadastro/cadastro').then(m => m.CadastroComponent) },
  { path: 'checkout',     loadComponent: () => import('./pages/checkout/checkout').then(m => m.CheckoutComponent) },
  { path: 'pedidos',      loadComponent: () => import('./pages/pedidos/pedidos').then(m => m.PedidosComponent) },
  { path: 'perfil',       loadComponent: () => import('./pages/perfil/perfil').then(m => m.PerfilComponent) },
  { path: 'rastreamento', loadComponent: () => import('./pages/rastreamento/rastreamento').then(m => m.RastreamentoComponent) },
  { path: '**', redirectTo: 'home' },
];