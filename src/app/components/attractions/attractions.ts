
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy
} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-attractions',
  standalone: true,
  templateUrl: './attractions.html',
  styleUrl: './attractions.css',
  imports: [RouterLink],
})
export class Attractions implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private elementRef: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const elements =
      this.elementRef.nativeElement.querySelectorAll(
        '.attractions-heading, .attraction-card, .attractions-footer'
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
        rootMargin: '0px 0px -35px 0px'
      }
    );

    elements.forEach((element) => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
