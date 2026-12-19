import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  {
    path: 'products/:id/edit',
    loadComponent: () =>
      import('./components/product-edit/product-edit').then((m) => m.ProductEdit),
  },
  { path: 'about', component: About },
  { path: '**', component: NotFound },
];
