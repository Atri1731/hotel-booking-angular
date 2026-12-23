import { AfterViewInit, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ROOMS } from './rooms.data';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css'
})
export class Rooms implements AfterViewInit {
  private route = inject(ActivatedRoute);
  rooms = ROOMS;

  // Scrolls here when someone clicks "Back to all rooms"
  ngAfterViewInit(): void {
    if (this.route.snapshot.fragment === 'rooms') {
      setTimeout(() => document.getElementById('rooms')?.scrollIntoView(), 100);
    }
  }
}
