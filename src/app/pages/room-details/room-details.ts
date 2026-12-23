import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
// import { Room, ROOMS } from '../rooms/rooms.data';
import { Room, ROOMS } from '../../components/rooms/rooms.data';

@Component({
  selector: 'app-room-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './room-details.html',
  styleUrl: './room-details.css'
})
export class RoomDetails implements OnInit, OnDestroy {

  private routeSubscription?: Subscription;

  rooms = ROOMS;
  selectedRoom?: Room;
  photoIndex = 0;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      this.selectedRoom = this.rooms.find(room => room.slug === params.get('slug'));
      this.photoIndex = 0;
      window.scrollTo(0, 0);
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }

  move(step: number): void {
    const total = this.selectedRoom!.photos.length;
    this.photoIndex = (this.photoIndex + step + total) % total;
  }
}
