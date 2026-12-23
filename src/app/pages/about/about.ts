
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

const IMG = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements AfterViewInit, OnDestroy {

  private elementRef = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  photo = IMG + 'banner-11.png';

  highlights = [
    {
      title: 'In-Room Comforts',
      text: 'Free WiFi, a coffee maker, a fridge and a private bathroom, with parking at ground level.'
    },
    {
      title: 'Nearby Dining',
      text: 'We have no on-site restaurant, but the Jade District and its many places to eat are close by.'
    },
    {
      title: '82nd Avenue History',
      text: 'Our neon sign is a nod to the roadside motels that are part of the story of 82nd Avenue.'
    }
  ];

  faqs = [
    {
      question: 'What time are check-in and check-out?',
      answer: 'Check-in is at 3:00 PM and check-out is at 11:00 AM.'
    },
    {
      question: 'Is parking free?',
      answer: 'Yes, parking is free.'
    },
    {
      question: 'Do you serve breakfast?',
      answer: 'No, breakfast is not served.'
    },
    {
      question: 'Is there an airport shuttle?',
      answer: 'No, we do not offer an airport shuttle.'
    },
    {
      question: 'Do you have a pool or spa?',
      answer: 'No, there is no pool or spa.'
    },
    {
      question: 'Do rooms have balconies?',
      answer: 'No, rooms do not have balconies.'
    }
  ];

  ngAfterViewInit(): void {

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements: NodeListOf<HTMLElement> =
      this.elementRef.nativeElement.querySelectorAll('.reveal');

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
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach((element: HTMLElement) => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
