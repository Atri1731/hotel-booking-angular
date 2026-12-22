
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

interface Room {
  slug: string;
  name: string;
  image: string;
  tag: string;
  bed: string;
  guests: string;
  price: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-room-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './room-details.html',
  styleUrl: './room-details.css'
})
export class RoomDetails implements OnInit, OnDestroy {

  private routeSubscription?: Subscription;

  selectedRoom?: Room;

  rooms: Room[] = [
    {
      slug: 'economy-queen',
      name: 'Economy Queen Room',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85',
      tag: 'COMFORT STAY',
      bed: '1 Queen Bed',
      guests: 'Up to 2 Guests',
      price: '$109.99',
      description: 'A comfortable and practical room, ideal for solo travelers and couples looking for a relaxing stay.',
      features: [
        'Air Conditioning',
        'Free WiFi',
        'Microwave',
        'Cable TV'
      ]
    },
    {
      slug: 'economy-king',
      name: 'Economy King Room',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
      tag: 'GUEST FAVORITE',
      bed: '1 King Bed',
      guests: 'Up to 2 Guests',
      price: '$115.95',
      description: 'Enjoy extra sleeping space and a welcoming atmosphere in this comfortable king-bed accommodation.',
      features: [
        'Air Conditioning',
        'Free WiFi',
        'Microwave',
        'Smart TV'
      ]
    },
    {
      slug: 'two-queen-beds',
      name: 'Economy Two Queen Beds',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85',
      tag: 'FAMILY FRIENDLY',
      bed: '2 Queen Beds',
      guests: 'Up to 4 Guests',
      price: '$135.99',
      description: 'A convenient option for families and small groups, with comfortable space for up to four guests.',
      features: [
        'Air Conditioning',
        'Free WiFi',
        'Microwave',
        'Smart TV'
      ]
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');

      this.selectedRoom = this.rooms.find(
        room => room.slug === slug
      );
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }
}
