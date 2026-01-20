import { Routes } from '@angular/router';
import { CategoryList } from './components/pages/categories/category-list/category-list';
import { CategoryNewForm } from './components/pages/categories/category-new-form/category-new-form';
import { CategoryEditForm } from './components/pages/categories/category-edit-form/category-edit-form';
import { LoginRegistro } from './components/pages/login-registro/login-registro';
import { Products } from './components/pages/products/form-create-products/create-products';

export const routes: Routes = [
  {path: "login", component: LoginRegistro},
  {path:"dashboard/categories",component: CategoryList},
  {path:"dashboard/products",component:Products},
  {path:"dashboard/categories/new",component: CategoryNewForm},
  {path:"dashboard/categories/edit/:id",component: CategoryEditForm},
  {path: '', redirectTo: 'home', pathMatch: 'full' }
];
