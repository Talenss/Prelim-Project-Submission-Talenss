import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EmployeeDirectory } from './pages/employee-directory/employee-directory';
import { About } from './pages/about/about';
import { ProductsServices } from './pages/products-services/products-services';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'employees', component: EmployeeDirectory },
  { path: 'about', component: About },
  { path: 'products', component: ProductsServices },
  { path: '**', component: PageNotFound }
];