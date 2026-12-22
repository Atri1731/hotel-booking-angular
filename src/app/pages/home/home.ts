import { Component } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { Rooms } from '../../components/rooms/rooms';
import { Amenities } from '../../components/amenities/amenities';
import { Services } from '../../components/services/services';
import { Attractions } from '../../components/attractions/attractions';
import { Accessibility } from '../../components/accessibility/accessibility';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Rooms,
    Amenities,
    Services,
    Attractions,
    Accessibility,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}