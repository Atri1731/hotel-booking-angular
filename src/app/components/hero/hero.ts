
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  imports:[RouterLink]

})
export class Hero {
  @Input() title = 'Welcome to Best Value Inn';
  @Input() subtitle = 'Enjoy a comfortable and relaxing stay in Portland.';
  @Input() backgroundImage = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85';
}
