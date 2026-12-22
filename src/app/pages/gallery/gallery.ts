import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  selectedImage: string | null = null;

  images = [
    {
      title: 'Comfortable Guest Room',
      category: 'Rooms',
      url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000'
    },
    {
      title: 'Modern Hotel Interior',
      category: 'Interiors',
      url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000'
    },
    {
      title: 'Relaxing Bedroom',
      category: 'Rooms',
      url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1000'
    },
    {
      title: 'Welcoming Reception',
      category: 'Interiors',
      url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000'
    },
    {
      title: 'Comfortable Living Space',
      category: 'Interiors',
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000'
    },
    {
      title: 'Hotel Room Details',
      category: 'Rooms',
      url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000'
    }
  ];

  openImage(url: string): void {
    this.selectedImage = url;
  }

  closeImage(): void {
    this.selectedImage = null;
  }
}