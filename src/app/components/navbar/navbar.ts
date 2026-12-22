
import { Component, HostListener } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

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

  constructor(private router: Router) {}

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
