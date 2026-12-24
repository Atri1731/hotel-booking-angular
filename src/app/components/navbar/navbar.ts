
// import { Component, HostListener } from '@angular/core';
// import {
//   Router,
//   RouterLink,
//   RouterLinkActive
// } from '@angular/router';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [RouterLink, RouterLinkActive],
//   templateUrl: './navbar.html',
//   styleUrl: './navbar.css'
// })
// export class Navbar {
//   menuOpen = false;
//   moreOpen = false;
//   isScrolled = false;

//   constructor(private router: Router) {}

//   @HostListener('window:scroll')
//   onWindowScroll(): void {
//     this.isScrolled = window.scrollY > 40;
//   }

//   toggleMenu(): void {
//     this.menuOpen = !this.menuOpen;
//     this.moreOpen = false;
//   }

//   toggleMore(): void {
//     this.moreOpen = !this.moreOpen;
//   }

//   closeMenu(): void {
//     this.menuOpen = false;
//     this.moreOpen = false;
//   }

//   async navigateToHomeSection(
//     section: string,
//     route: string
//   ): Promise<void> {
//     this.closeMenu();

//     await this.router.navigateByUrl(route);

//     setTimeout(() => {
//       const element = document.getElementById(section);

//       if (element) {
//         element.scrollIntoView({
//           behavior: 'smooth',
//           block: 'start'
//         });
//       }
//     }, 150);
//   }
// }



import { Component, HostListener } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  NavigationEnd
} from '@angular/router';

import { Title } from '@angular/platform-browser';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  menuOpen = false;
  moreOpen = false;
  isScrolled = false;

  constructor(
    private router: Router,
    private titleService: Title
  ) {

    // Change browser tab title when route changes
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {

        const route = this.router.url.split('?')[0];

        const titles: { [key: string]: string } = {
          '/': 'Home',
          '/rooms': 'Rooms & Suites',
          '/amenities': 'Amenities',
          '/attractions': 'Attractions',
          '/accessibility': 'Accessibility',
          '/contact': 'Contact',
          '/about': 'About Us',
          '/gallery': 'Gallery',
          '/careers': 'Careers'
        };

        const pageTitle = titles[route] || 'Best Value Inn';

        this.titleService.setTitle(
          `${pageTitle} | Best Value Inn`
        );

      });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 40;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.moreOpen = false;
  }

  toggleMore(): void {
    this.moreOpen = !this.moreOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
    this.moreOpen = false;
  }

  async navigateToHomeSection(
    section: string,
    route: string
  ): Promise<void> {
    this.closeMenu();

    await this.router.navigateByUrl(route);

    setTimeout(() => {
      const element = document.getElementById(section);

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 150);
  }
}
