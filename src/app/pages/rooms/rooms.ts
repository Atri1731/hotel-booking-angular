
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rooms-page',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css'
})
export class RoomsPage {
  rooms = [
    {
      name: 'Economy Queen Room',
      price: 109.99,
      bed: '1 Queen Bed',
      guests: 2,
      size: 'Comfortable accommodation',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000',
      description: 'Enjoy a relaxing stay in our comfortable Queen Room, thoughtfully designed for couples and solo travellers.'
    },
    {
      name: 'Economy King Room',
      price: 115.95,
      bed: '1 King Bed',
      guests: 2,
      size: 'Spacious accommodation',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1000',
      description: 'Relax in a spacious king-bed room offering a comfortable environment for a peaceful hotel stay.'
    },
    {
      name: 'Economy Two Queen Beds',
      price: 135.99,
      bed: '2 Queen Beds',
      guests: 4,
      size: 'Family-friendly accommodation',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000',
      description: 'Perfect for families and small groups, this room offers two comfortable queen beds.'
    }
  ];

  amenities = [
    'Free WiFi',
    'Air Conditioning',
    'Flat-Screen TV',
    'Private Bathroom',
    'Refrigerator',
    'Coffee & Tea Maker',
    'Hair Dryer',
    'Daily Housekeeping'
  ];
}
