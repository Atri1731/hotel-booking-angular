
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  inject
} from '@angular/core';

import { AmenitiesDetails } from './amenities-details';

@Component({
  selector: 'app-amenities',
  standalone: true,
  templateUrl: './amenities.html',
  styleUrl: './amenities.css',
  imports: [AmenitiesDetails]
})
export class Amenities implements AfterViewInit, OnDestroy {

  private elementRef = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  groups = [
    {
      title: 'In your room',
      subtitle: 'Comfort after a long day',
      items: [
        { name: 'Comfortable Beds', text: 'Queen and king room options.', icon: 'M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M7 12h.01' },
        { name: 'Flat-Screen TV', text: 'Relax and unwind.', icon: 'M3 5h18v12H3zM8 21h8M12 17v4' },
        { name: 'Air Conditioning', text: 'Keep your room cool.', icon: 'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2' },
        { name: 'Shower / Tub', text: 'Freshen up after travel.', icon: 'M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2' },
        { name: 'Free WiFi', text: 'Stay connected.', icon: 'M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01' }
      ]
    },
    {
      title: 'Hotel services',
      subtitle: 'Help when you need it',
      items: [
        { name: '24-Hour Front Desk', text: 'Help whenever you arrive.', icon: 'M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4' },
        { name: 'Daily Housekeeping', text: 'Fresh linens and towels.', icon: 'M12 3v4M12 9l1.5 3.5L17 14l-3.5 1.5L12 19l-1.5-3.5L7 14l3.5-1.5zM5 5v3M3.5 6.5h3M19 17v4M17 19h4' },
        { name: 'Free Parking', text: 'On site, at no extra cost.', icon: 'M4 4h16v16H4zM9 17V7h4a3 3 0 0 1 0 6H9' },
        { name: 'Ice & Vending', text: 'Ice, snacks and drinks on site.', icon: 'M6 3h12v18H6zM9 7h6M9 11h6M10 17h4' }
      ]
    },
    {
      title: 'Good to know',
      subtitle: 'Plan your visit',
      items: [
        { name: 'Family Rooms', text: 'Space for up to four.', icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3a4 4 0 0 1 0 8M19 14a5 5 0 0 1 3 5v2' },
        { name: 'Pet Friendly', text: 'Ask about bringing your pet.', icon: 'M12 13c-3 0-6 4-4 6s3 0 4 0 2 2 4 0-1-6-4-6M6 11h.01M9 6h.01M15 6h.01M18 11h.01' },
        { name: 'Non-Smoking Rooms', text: 'Fresh, smoke-free stays.', icon: 'M3 3l18 18M3 14h11v4H3zM18 14h3v4M18 10c0-3-3-2-3-5' },
        { name: 'Wheelchair Accessible', text: 'Ask us about accessible rooms.', icon: 'M11 4h.01M10 8v6h5l2 5M10 11h5M8 12a5 5 0 1 0 6 7' },
        { name: 'Great Location', text: 'Right on SE 82nd Ave.', icon: 'M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5' }
      ]
    }
  ];

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements: NodeListOf<HTMLElement> =
      this.elementRef.nativeElement.querySelectorAll(
        '.hero-kicker, .hero-title, .hero-description, .groups article'
      );

    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    elements.forEach((element, index) => {
      const delay = index < 3
        ? index * 140
        : (index - 3) * 160;

      element.style.transitionDelay = `${delay}ms`;
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
