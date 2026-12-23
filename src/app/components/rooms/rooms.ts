// import { AfterViewInit, Component, inject } from '@angular/core';
// import { ActivatedRoute, RouterLink } from '@angular/router';
// import { ROOMS } from './rooms.data';

// @Component({
//   selector: 'app-rooms',
//   standalone: true,
//   imports: [RouterLink],
//   templateUrl: './rooms.html',
//   styleUrl: './rooms.css'
// })
// export class Rooms implements AfterViewInit {
//   private route = inject(ActivatedRoute);
//   rooms = ROOMS;

//   // Scrolls here when someone clicks "Back to all rooms"
//   ngAfterViewInit(): void {
//     if (this.route.snapshot.fragment === 'rooms') {
//       setTimeout(() => document.getElementById('rooms')?.scrollIntoView(), 100);
//     }
//   }
// }



import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ROOMS } from './rooms.data';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css'
})
export class Rooms implements AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private elementRef = inject(ElementRef);
  private observer?: IntersectionObserver;

  rooms = ROOMS;

  ngAfterViewInit(): void {
    // Keep the existing "Back to all rooms" scrolling behavior.
    if (this.route.snapshot.fragment === 'rooms') {
      setTimeout(() => {
        document.getElementById('rooms')?.scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);
    }

    // Reveal the heading, room cards and bottom note as they enter view.
    const elements = this.elementRef.nativeElement.querySelectorAll(
      '.section-heading, .room-card, .rooms-note'
    );

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add('is-visible');
          this.observer?.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach((element: HTMLElement, index: number) => {
      element.style.transitionDelay = `${index * 100}ms`;
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
