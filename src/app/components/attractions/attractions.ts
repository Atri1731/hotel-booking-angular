
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';

import {
  DomSanitizer,
  SafeResourceUrl
} from '@angular/platform-browser';

type Category = 'Sights' | 'Food' | 'Shopping' | 'Outdoors' | 'Fun';

interface Place {
  name: string;
  category: Category;
  distance: string;
  text?: string;
}

const HOTEL = '3310 SE 82nd Ave, Portland, OR 97266';

@Component({
  selector: 'app-attractions',
  standalone: true,
  templateUrl: './attractions.html',
  styleUrl: './attractions.css'
})
export class Attractions implements AfterViewInit, OnDestroy {

  @ViewChild('map') map?: ElementRef<HTMLElement>;

  private elementRef = inject(ElementRef);
  private sanitizer = inject(DomSanitizer);

  private observer?: IntersectionObserver;

  places: Place[] = [
    {
      name: 'OMSI Science Museum',
      category: 'Sights',
      distance: 'About 15 min by car',
      text: 'Hands-on science, a planetarium and submarine tours on the Willamette River.'
    },
    {
      name: 'Downtown & Portland Art Museum',
      category: 'Sights',
      distance: 'About 20 min by car',
      text: 'Museums, riverfront parks and downtown shopping.'
    },
    {
      name: 'Mt. Tabor Park',
      category: 'Outdoors',
      distance: 'About 10 min by car',
      text: 'A former volcano with walking trails and skyline views.'
    },
    {
      name: 'Jade District',
      category: 'Food',
      distance: 'Under 1 mile',
      text: 'Asian restaurants and markets along SE 82nd Avenue.'
    },
    {
      name: 'Fubonn Shopping Center',
      category: 'Shopping',
      distance: '0.5 miles',
      text: 'A large Asian supermarket, food court and specialty shops.'
    },
    { name: 'Black Bear Diner', category: 'Food', distance: '0.2 miles' },
    { name: 'Pho Van', category: 'Food', distance: '0.4 miles' },
    { name: 'HK Cafe (Dim Sum)', category: 'Food', distance: '0.5 miles' },
    { name: 'Chinese Village', category: 'Food', distance: '0.6 miles' },
    { name: 'Zoiglhaus Brewing Company', category: 'Food', distance: '1.5 miles' },
    { name: 'Eastport Plaza', category: 'Shopping', distance: 'Under 1 mile' },
    { name: 'Mall 205', category: 'Shopping', distance: '2 miles' },
    { name: 'Clackamas Town Center', category: 'Shopping', distance: '6 miles' },
    { name: 'Springwater Corridor Trail', category: 'Outdoors', distance: '2 miles' },
    { name: 'KingPins Portland', category: 'Fun', distance: '1 mile' }
  ];

  filters: ('All' | Category)[] = [
    'All',
    'Sights',
    'Food',
    'Shopping',
    'Outdoors',
    'Fun'
  ];

  filter: 'All' | Category = 'All';

  active: Place = this.places[0];

  mapUrl: SafeResourceUrl = this.buildMap(this.active);

  get visible(): Place[] {
    return this.places.filter(
      place => this.filter === 'All' || place.category === this.filter
    );
  }

  ngAfterViewInit(): void {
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

    this.observeElements();
  }

  private observeElements(): void {
    const elements = this.elementRef.nativeElement.querySelectorAll(
      '.section-heading, .filters, .place-item, .map-card'
    );

    elements.forEach((element: Element) => {
      this.observer?.observe(element);
    });
  }

  setFilter(filter: 'All' | Category): void {
    this.filter = filter;

    if (!this.visible.includes(this.active)) {
      const firstPlace = this.visible[0];

      if (firstPlace) {
        this.show(firstPlace);
      }
    }

    // Observe the newly rendered filtered cards
    setTimeout(() => {
      this.observeElements();
    }, 0);
  }

  select(place: Place): void {
    this.show(place);

    if (window.innerWidth <= 860) {
      this.map?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }

  directions(place: Place): string {
    return 'https://www.google.com/maps/dir/?api=1' +
      '&origin=' + encodeURIComponent(HOTEL) +
      '&destination=' +
      encodeURIComponent(place.name + ', Portland, OR');
  }

  private show(place: Place): void {
    this.active = place;
    this.mapUrl = this.buildMap(place);
  }

  private buildMap(place: Place): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.google.com/maps?output=embed&q=' +
      encodeURIComponent(place.name + ', Portland, OR')
    );
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
