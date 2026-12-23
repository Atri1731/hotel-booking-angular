
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Rooms } from './components/rooms/rooms';
import { Attractions } from './components/attractions/attractions';
import { Accessibility } from './components/accessibility/accessibility';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Best Value Inn | Portland, Oregon'
  },

  // Home page section URLs
  {
    path: 'rooms',
    component: Rooms,
    data: { section: 'rooms' }
  },
  
  {
    path: 'attractions',
    component: Attractions,
    data: { section: 'attractions' }
  },
  {
    path: 'accessibility',
    component: Accessibility,
    data: { section: 'accessibility' }
  },
  {
    path: 'contact',
    component: Contact,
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
