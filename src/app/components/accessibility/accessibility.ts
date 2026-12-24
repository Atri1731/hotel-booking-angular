import { Component } from '@angular/core';

@Component({
  selector: 'app-accessibility',
  standalone: true,
  templateUrl: './accessibility.html',
  styleUrl: './accessibility.css'
})
export class Accessibility {
  readonly base = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';

  readonly features = [
    { icon: '♿', title: 'Accessible Guest Rooms', text: 'We offer wheelchair-accessible rooms designed with mobility in mind.',
      points: ['Wheelchair accessible rooms/facilities', 'Walk-in shower', 'Physically challenged rooms available'] },
    { icon: '🚿', title: 'Bathroom Safety Features', text: 'Accessible bathrooms include safety features for comfort and independence.',
      points: ['Grab bars and rails in bathroom', 'Raised toilet with grab bars', 'Safety bar in shower', 'Bathtub seat available'] },
    { icon: '🅿️', title: 'Easy Property Access', text: 'Every room opens directly to ground-level parking, with no stairs or elevator to reach your room.',
      points: ['Ground-floor rooms with direct exterior access', 'Accessible parking near room entrances', 'Level, step-free walkways throughout'] }
  ];

  readonly benefits = [
    { icon: '🅿️', title: 'Accessible Parking' },
    { icon: '🏨', title: 'Ground-Floor Rooms' },
    { icon: '🚿', title: 'Walk-in Showers' },
    { icon: '🛡️', title: 'Grab Bars & Safety Features' },
    { icon: '♿', title: 'Step-Free Access' },
    { icon: '🛁', title: 'Accessible Bathrooms' }
  ];
}