// import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-amenities',
//   standalone: true,
//   templateUrl: './amenities.html',
//   styleUrl: './amenities.css',
//   imports: [RouterLink],
// })
// export class Amenities {
//   readonly base = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';

//   readonly amenities = [
//     { title: 'Comfortable queen beds', image: '4-1.jpg' },
//     { title: 'Free on-site parking', image: 'banner-3.avif' },
//     { title: 'Queen and standard rooms', image: '1.jpg' },
//     { title: '24/7 front desk', image: 'cta.avif' },
//     { title: 'Prime SE 82nd location', image: 'banner-2.avif' },
//     { title: 'Flat-screen TV', image: '3-1.jpg' },
//     { title: 'WiFi in all areas', image: 'amenity-1.webp' },
//     { title: 'Non-smoking rooms', image: '1-1.jpg' },
//     { title: 'Family rooms', image: '2.jpg' },
//     { title: 'Air conditioning', image: '4-1.jpg' },
//     { title: 'Shower and tub', image: '6-1.jpg' },
//     { title: 'Pet-friendly stays', image: '4.jpg' }
//   ];

//   readonly featureGroups = [
//     { icon: '🛏️', title: 'In your room', items: ['Air conditioning', 'Cable channels', 'Telephone', 'Microwave', 'Smart TV in selected rooms', 'Refrigerator in selected rooms'] },
//     { icon: '🚿', title: 'Comfort and access', items: ['Towels', 'Bath or shower', 'Safe in selected rooms', 'Work space in selected rooms', 'Accessible rooms with roll-in showers and grab bars'] },
//     { icon: '🛎️', title: 'Around the hotel', items: ['WiFi in all areas', '24-hour front desk', 'Free self parking', 'Daily housekeeping'] }
//   ];

//   readonly services = [
//     { title: 'Free self parking', image: 'banner-3.avif', text: 'Park right on site at no charge, with no reservation needed. The lot is well lit for late arrivals.' },
//     { title: '24-hour front desk', image: 'cta.avif', text: 'Get help any time with check-in, check-out and local directions.' },
//     { title: 'Daily housekeeping', image: 'amenity-1.webp', text: 'Enjoy fresh linens and towels, a tidy room and toiletries restocked on request.' }
//   ];
// }


// import {
//   AfterViewInit,
//   Component,
//   ElementRef,
//   OnDestroy
// } from '@angular/core';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-amenities',
//   standalone: true,
//   templateUrl: './amenities.html',
//   styleUrl: './amenities.css',
//   imports: [RouterLink],
// })
// export class Amenities implements AfterViewInit, OnDestroy {
//   constructor(private elementRef: ElementRef) {}

//   private observer?: IntersectionObserver;

//   readonly base = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';

//   readonly amenities = [
//     { title: 'Comfortable queen beds', image: '4-1.jpg' },
//     { title: 'Free on-site parking', image: 'banner-3.avif' },
//     { title: 'Queen and standard rooms', image: '1.jpg' },
//     { title: '24/7 front desk', image: 'cta.avif' },
//     { title: 'Prime SE 82nd location', image: 'banner-2.avif' },
//     { title: 'Flat-screen TV', image: '3-1.jpg' },
//     { title: 'WiFi in all areas', image: 'amenity-1.webp' },
//     { title: 'Non-smoking rooms', image: '1-1.jpg' },
//     { title: 'Family rooms', image: '2.jpg' },
//     { title: 'Air conditioning', image: '4-1.jpg' },
//     { title: 'Shower and tub', image: '6-1.jpg' },
//     { title: 'Pet-friendly stays', image: '4.jpg' }
//   ];

//   readonly featureGroups = [
//     { icon: '🛏️', title: 'In your room', items: ['Air conditioning', 'Cable channels', 'Telephone', 'Microwave', 'Smart TV in selected rooms', 'Refrigerator in selected rooms'] },
//     { icon: '🚿', title: 'Comfort and access', items: ['Towels', 'Bath or shower', 'Safe in selected rooms', 'Work space in selected rooms', 'Accessible rooms with roll-in showers and grab bars'] },
//     { icon: '🛎️', title: 'Around the hotel', items: ['WiFi in all areas', '24-hour front desk', 'Free self parking', 'Daily housekeeping'] }
//   ];

//   readonly services = [
//     { title: 'Free self parking', image: 'banner-3.avif', text: 'Park right on site at no charge, with no reservation needed. The lot is well lit for late arrivals.' },
//     { title: '24-hour front desk', image: 'cta.avif', text: 'Get help any time with check-in, check-out and local directions.' },
//     { title: 'Daily housekeeping', image: 'amenity-1.webp', text: 'Enjoy fresh linens and towels, a tidy room and toiletries restocked on request.' }
//   ];

//   ngAfterViewInit(): void {
//     const elements = this.elementRef.nativeElement.querySelectorAll(
//       '.hero, .wrap > h2, .wrap > .lead, .tiles figure, .groups article, .row'
//     );

//     this.observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('is-visible');
//             this.observer?.unobserve(entry.target);
//           }
//         });
//       },
//       {
//         threshold: 0.12,
//         rootMargin: '0px 0px -50px 0px'
//       }
//     );

//     elements.forEach((element: Element) => {
//       this.observer?.observe(element);
//     });
//   }

//   ngOnDestroy(): void {
//     this.observer?.disconnect();
//   }
// }




import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy
} from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-amenities',
  standalone: true,
  templateUrl: './amenities.html',
  styleUrl: './amenities.css',
  imports: [RouterLink],
})
export class Amenities implements AfterViewInit, OnDestroy {

  constructor(private elementRef: ElementRef) {}

  private observer?: IntersectionObserver;

  readonly base = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';

  readonly amenities = [
    { title: 'Comfortable queen beds', image: '4-1.jpg' },
    { title: 'Free on-site parking', image: 'banner-3.avif' },
    { title: 'Queen and standard rooms', image: '1.jpg' },
    { title: '24/7 front desk', image: 'cta.avif' },
    { title: 'Prime SE 82nd location', image: 'banner-2.avif' },
    { title: 'Flat-screen TV', image: '3-1.jpg' },
    { title: 'WiFi in all areas', image: 'amenity-1.webp' },
    { title: 'Non-smoking rooms', image: '1-1.jpg' },
    { title: 'Family rooms', image: '2.jpg' },
    { title: 'Air conditioning', image: '4-1.jpg' },
    { title: 'Shower and tub', image: '6-1.jpg' },
    { title: 'Pet-friendly stays', image: '4.jpg' }
  ];

  readonly featureGroups = [
    { icon: '🛏️', title: 'In your room', items: ['Air conditioning', 'Cable channels', 'Telephone', 'Microwave', 'Smart TV in selected rooms', 'Refrigerator in selected rooms'] },
    { icon: '🚿', title: 'Comfort and access', items: ['Towels', 'Bath or shower', 'Safe in selected rooms', 'Work space in selected rooms', 'Accessible rooms with roll-in showers and grab bars'] },
    { icon: '🛎️', title: 'Around the hotel', items: ['WiFi in all areas', '24-hour front desk', 'Free self parking', 'Daily housekeeping'] }
  ];

  readonly services = [
    { title: 'Free self parking', image: 'banner-3.avif', text: 'Park right on site at no charge, with no reservation needed. The lot is well lit for late arrivals.' },
    { title: '24-hour front desk', image: 'cta.avif', text: 'Get help any time with check-in, check-out and local directions.' },
    { title: 'Daily housekeeping', image: 'amenity-1.webp', text: 'Enjoy fresh linens and towels, a tidy room and toiletries restocked on request.' }
  ];

  ngAfterViewInit(): void {

const elements = this.elementRef.nativeElement.querySelectorAll(
  '.hero, .hero-content, .wrap > h2, .wrap > .lead, .tiles figure, .groups article, .row'
);
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach((element: Element, index: number) => {
      (element as HTMLElement).style.transitionDelay =
        `${(index % 4) * 120}ms`;

      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
