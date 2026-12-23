import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

const BASE = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  readonly hero = BASE + 'banner-33.png';
  readonly filters = ['All', 'Rooms', 'Property'];
  filter = 'All';
  index: number | null = null;

  readonly images = [
    ['4-1.jpg', 'Comfortable beds', 'Rooms'],
    ['banner-33.png', 'Hotel exterior', 'Property'],
    ['1.jpg', 'Guest room', 'Rooms'],
    ['cta.avif', 'Front desk service', 'Property'],
    ['2.jpg', 'Family room', 'Rooms'],
    ['banner-3.avif', 'Free parking', 'Property'],
    ['6-1.jpg', 'Bath and shower', 'Rooms'],
    ['banner-2.avif', 'SE 82nd location', 'Property'],
    ['3-1.jpg', 'In-room television', 'Rooms'],
    ['amenity-1.webp', 'Guest facilities', 'Property'],
    ['1-1.jpg', 'Non-smoking room', 'Rooms'],
    ['4.jpg', 'Room details', 'Rooms']
  ].map(([file, title, category]) => ({ url: BASE + file, title, category }));

  get visible() {
    return this.images.filter(i => this.filter === 'All' || i.category === this.filter);
  }

  step(by: number): void {
    if (this.index === null) return;
    const total = this.visible.length;
    this.index = (this.index + by + total) % total;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (this.index === null) return;
    if (event.key === 'Escape') this.index = null;
    if (event.key === 'ArrowRight') this.step(1);
    if (event.key === 'ArrowLeft') this.step(-1);
  }
}