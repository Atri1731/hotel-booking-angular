import { Routes } from '@angular/router';

import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About)
  },
    {
    path: 'gallery',
    loadComponent: () =>
      import('./pages/gallery/gallery').then(m => m.Gallery),
    title: 'Gallery | Best Value Inn'
  },
  {
  path: 'careers',
  loadComponent: () =>
    import('./pages/careers/careers').then(m => m.Careers),
  title: 'Careers | Best Value Inn'
},
  {
    path: '**',
    redirectTo: ''
  }
];