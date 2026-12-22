
// import {
//   Component,
//   AfterViewInit,
//   OnDestroy
// } from '@angular/core';

// import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
// import { filter, Subscription } from 'rxjs';

// import { Hero } from '../../components/hero/hero';
// import { Rooms } from '../../components/rooms/rooms';
// import { Amenities } from '../../components/amenities/amenities';
// import { Services } from '../../components/services/services';
// import { Attractions } from '../../components/attractions/attractions';
// import { Accessibility } from '../../components/accessibility/accessibility';
// import { Contact } from '../../components/contact/contact';

// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [
//     Hero,
//     Rooms,
//     Amenities,
//     Services,
//     Attractions,
//     Accessibility,
//     Contact
//   ],
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class Home implements AfterViewInit, OnDestroy {

//   private subscription?: Subscription;

//   constructor(
//     private router: Router,
//     private route: ActivatedRoute
//   ) {}

//   ngAfterViewInit(): void {
//     this.subscription = this.router.events
//       .pipe(filter(event => event instanceof NavigationEnd))
//       .subscribe(() => {
//         this.scrollToSection();
//       });

//     setTimeout(() => this.scrollToSection(), 300);
//   }

//   private scrollToSection(): void {
//     const section = this.route.snapshot.data['section'];

//     if (!section) {
//       window.scrollTo({ top: 0, behavior: 'auto' });
//       return;
//     }

//     const element = document.getElementById(section);

//     if (element) {
//       element.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start'
//       });
//     }
//   }

//   ngOnDestroy(): void {
//     this.subscription?.unsubscribe();
//   }
// }



import { Component } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { Rooms } from '../../components/rooms/rooms';
import { Amenities } from '../../components/amenities/amenities';
import { Services } from '../../components/services/services';
import { Attractions } from '../../components/attractions/attractions';
import { Accessibility } from '../../components/accessibility/accessibility';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Rooms,
    Amenities,
    Services,
    Attractions,
    Accessibility,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
