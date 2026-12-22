
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Best Value Inn | Portland, Oregon'
  },

  // Home page section URLs
  {
    path: 'rooms',
    component: Home,
    data: { section: 'rooms' }
  },
  {
    path: 'services',
    component: Home,
    data: { section: 'services' }
  },
  {
    path: 'attractions',
    component: Home,
    data: { section: 'attractions' }
  },
  {
    path: 'accessibility',
    component: Home,
    data: { section: 'accessibility' }
  },
  {
    path: 'contact',
    component: Home,
    data: { section: 'contact' }
  },

  // Individual room details
  {
    path: 'rooms/:slug',
    loadComponent: () =>
      import('./pages/room-details/room-details')
        .then(m => m.RoomDetails)
  },

  // Other pages
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About),
    title: 'About Us | Best Value Inn'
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
    path: 'amenities',
    loadComponent: () =>
      import('./components/amenities/amenities')
        .then(m => m.Amenities),
    title: 'Hotel Amenities | Best Value Inn'
  },

  {
    path: '**',
    redirectTo: ''
  }
];
