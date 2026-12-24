import { Component } from '@angular/core';

@Component({
  selector: 'app-amenities-details',
  standalone: true,
  template: `
    <section class="block">
      <header><small>REST & RELAX</small><h2>Find your perfect room</h2></header>
      <div class="tabs">
        @for (r of rooms; track r.name; let i = $index) {
          <button type="button" [class.on]="active === i" (click)="active = i">{{ r.name }}</button>
        }
      </div>
      @for (r of [rooms[active]]; track r.name) {
        <div class="split room">
          <img [src]="base + r.image" [alt]="r.name" />
          <div>
            <h3>{{ r.name }}</h3>
            <p>{{ r.size }}</p>
            <ul class="chips">@for (f of r.features; track f) { <li>{{ f }}</li> }</ul>
            <p><strong>\${{ r.price }}</strong> / night, from</p>
            <a class="btn" [href]="book + r.id" target="_blank" rel="noopener">Book this room</a>
          </div>
        </div>
      }
    </section>

    <section class="block white">
      <header><small>MADE FOR YOUR COMFORT</small><h2>Services that make it easy</h2></header>
      <div class="cards">
        @for (s of services; track s.title; let i = $index) {
          <article class="reveal">
            <div class="pic">
              <img [src]="base + s.image" [alt]="s.title" loading="lazy" />
              <b>0{{ i + 1 }}</b>
            </div>
            <div class="body">
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
              <ul>@for (point of s.points; track point) { <li>{{ point }}</li> }</ul>
              <a class="btn" [href]="book" target="_blank" rel="noopener">Book now →</a>
            </div>
          </article>
        }
      </div>
    </section>

    <div class="band"><p>Stay easy on SE 82nd Avenue.</p></div>

    <section class="block">
      <header><small>AROUND YOU</small><h2>What’s nearby</h2></header>
      <ol>
        @for (n of nearby; track n.name) { <li class="reveal"><span>{{ n.name }}</span><b>{{ n.miles }} mi</b></li> }
      </ol>
    </section>

    <section class="block white">
      <header><small>GOOD TO KNOW</small><h2>Before you arrive</h2></header>
      @for (f of faqs; track f.q) {
        <details class="reveal"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      }
    </section>

    <section class="cta">
      <h2>Make your stay memorable</h2>
      <p>3310 SE 82nd Ave, Portland, OR 97266</p>
      <a class="btn" [href]="book" target="_blank" rel="noopener">Book your stay</a>
      <a class="btn line" href="tel:+15037774786">(503) 777-4786</a>
    </section>
  `,
  styles: `
    :host { display: block; --green: #14342d; --gold: #e6c48c; --cream: #f7f3ea; --space: clamp(56px, 8vw, 96px); background: var(--cream); color: var(--green); }
    * { box-sizing: border-box; }
    .block { padding: var(--space) max(5%, calc((100% - 1100px) / 2)); }
    .white { background: #fff; }
    .block:first-of-type { padding-top: 56px; }
    header { text-align: center; margin-bottom: 40px; }
    small { color: #8f6a36; font-weight: 800; letter-spacing: 3px; }
    h2, h3 { margin: 10px 0; font-family: 'Playfair Display', Georgia, serif; line-height: 1.2; color: inherit; }
    h2 { font-size: clamp(30px, 4vw, 44px); }
    h3 { font-size: 28px; }
    p { line-height: 1.8; }
    .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 40px; }
    button { padding: 12px 22px; border: 1px solid var(--green); border-radius: 40px; background: none; color: inherit; font: 700 14px system-ui, sans-serif; cursor: pointer; transition: .3s; }
    button.on { background: var(--green); color: #fff; }
    .split { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: clamp(24px, 5vw, 64px); }
    .split img { width: 100%; height: 360px; object-fit: cover; border-radius: 24px; }
    .room { animation: roomEnter .75s cubic-bezier(.22, 1, .36, 1) both; }
    .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; }
    article { display: flex; flex-direction: column; overflow: hidden; border-radius: 28px; background: var(--cream); box-shadow: 0 20px 45px #0b251f1f; transition: translate .4s, box-shadow .4s; }
    article:hover { translate: 0 -12px; box-shadow: 0 34px 60px #0b251f38; }
    .pic { position: relative; height: 230px; }
    .pic img { width: 100%; height: 100%; object-fit: cover; transition: scale .8s; }
    article:hover img { scale: 1.08; }
    .pic { overflow: hidden; }
    .pic b { position: absolute; left: 24px; bottom: 0; padding: 10px 20px; border-radius: 18px 18px 0 0; background: var(--cream); color: #8f6a36; font: italic 700 30px Georgia, serif; }
    .body { display: flex; flex: 1; flex-direction: column; align-items: flex-start; padding: 20px 26px 28px; }
    .body h3 { font-size: 24px; }
    .body p { margin: 0 0 14px; }
    .body ul { align-self: stretch; margin-bottom: 22px; }
    .body li { padding: 10px 0; border-top: 1px solid #14342d1f; font-size: 14px; }
    .body li::before { content: '✓'; display: inline-block; width: 22px; height: 22px; margin-right: 10px; border-radius: 50%; background: var(--green); color: var(--gold); text-align: center; line-height: 22px; font-size: 12px; }
    .body .btn { margin: auto 0 0; }
    ul, ol { list-style: none; padding: 0; margin: 0; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0; }
    .chips li { padding: 8px 16px; border-radius: 40px; background: #fff; font-size: 14px; }
    strong { font: 700 40px 'Playfair Display', Georgia, serif; }
    .btn { display: inline-block; margin: 6px 8px 0 0; padding: 14px 28px; border: 1px solid var(--gold); border-radius: 40px; background: var(--gold); color: var(--green); font-weight: 800; text-decoration: none; transition: translate .3s; }
    .btn:hover { translate: 0 -4px; box-shadow: 0 12px 25px #0b251f29; }
    .band { display: grid; place-items: center; min-height: 340px; padding: 24px; text-align: center; color: #fff; background: linear-gradient(#0b251fb3, #0b251fb3), url('https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/banner-33.png') center / cover; }
    .band p { font: 600 clamp(28px, 4vw, 46px)/1.3 'Playfair Display', Georgia, serif; }
    ol, details { max-width: 760px; margin-inline: auto; }
    ol li { display: flex; justify-content: space-between; gap: 16px; padding: 22px 4px; border-bottom: 1px solid #14342d26; font-size: 18px; transition: padding .3s; }
    ol li:hover { padding-left: 16px; }
    details { padding: 20px 4px; border-bottom: 1px solid #14342d26; }
    summary { font-weight: 800; cursor: pointer; }
    .cta { padding: var(--space) 20px; text-align: center; background: var(--green); color: #fff; }
    .cta .line { background: none; color: #fff; }
    @keyframes up { from { opacity: 0; transform: translateY(36px); } }

/* =================================
   ROOM & TAB ANIMATIONS
================================= */

@keyframes roomEnter {
  from { opacity: 0; transform: translateY(28px) scale(.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.tabs button {
  transition:
    background .3s ease,
    color .3s ease,
    transform .3s ease,
    box-shadow .3s ease;
}

.tabs button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(20, 52, 45, .12);
}

.tabs button.on {
  box-shadow: 0 8px 22px rgba(20, 52, 45, .2);
}

/* =================================
   SCROLL REVEAL
================================= */

@supports (animation-timeline: view()) {
  .reveal {
    animation: revealUp linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 45%;
  }

  @keyframes revealUp {
    from {
      opacity: 0;
      transform: translateY(35px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

/* =================================
   FAQ INTERACTION
================================= */

details {
  transition:
    background .3s ease,
    padding .3s ease;
}

details:hover {
  padding-left: 14px;
  padding-right: 14px;
  background: #f7f3ea;
}

summary {
  transition: color .3s ease;
}

summary:hover {
  color: #98713b;
}

/* =================================
   BUTTON ANIMATION
================================= */

.btn {
  transition: translate .3s ease, box-shadow .35s ease, background .35s ease;
}
.btn:hover {
  translate: 0 -4px;
  box-shadow: 0 12px 25px rgba(11, 37, 31, .16);
}


/* =================================
   SECTION / CARD / CTA ANIMATIONS
================================= */

.block header {
  animation: headingEnter .8s cubic-bezier(.22, 1, .36, 1) both;
}
@keyframes headingEnter {
  from { opacity: 0; transform: translateY(22px); }
  to { opacity: 1; transform: translateY(0); }
}
.cards article {
  animation: cardEnter .7s cubic-bezier(.22, 1, .36, 1) both;
}
.cards article:nth-child(2) { animation-delay: .12s; }
.cards article:nth-child(3) { animation-delay: .24s; }
@keyframes cardEnter {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.pic img { transition: transform .8s ease, filter .5s ease; }
article:hover .pic img { transform: scale(1.07); filter: saturate(1.08); }
.band { background-position: center; transition: background-position 1s ease; }
.band:hover { background-position: center 56%; }
details[open] summary { color: #98713b; }
details[open] p { animation: faqAnswer .35s ease both; }
@keyframes faqAnswer {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}
.cta h2, .cta p, .cta .btn { animation: headingEnter .7s ease both; }
.cta p { animation-delay: .12s; }
.cta .btn { animation-delay: .22s; }

/* =================================
   REDUCED MOTION
================================= */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
    @media (max-width: 760px) {
      .split { grid-template-columns: 1fr; }
      .split img { height: 240px; }
      .cards { grid-template-columns: 1fr; max-width: 480px; margin: auto; }
    }
    `
})
export class AmenitiesDetails {
  base = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';
  book = 'https://www.bestvaluepdx.com/rooms/rooms/';
  active = 0;

  rooms = [
    { name: 'Economy Queen', id: '8538c5bd-9b13-442e-88bf-a480a67d2993', image: '1.jpg', price: '109.99', size: '2 guests · 1 queen bed · 240 sq ft', features: ['Air conditioning', 'Cable channels', 'Microwave', 'Telephone'] },
    { name: 'Economy King', id: '39ceaba7-0f29-433c-9584-f9b329554eb3', image: '4-1.jpg', price: '115.95', size: '2 guests · 1 king bed · 240 sq ft', features: ['Smart TV', 'Refrigerator', 'Microwave', 'Free WiFi'] },
    { name: 'Two Queen Beds', id: 'e6db80f1-e492-45b5-8c61-3078b60f5de2', image: '2.jpg', price: '135.99', size: '4 guests · 2 queen beds · 300 sq ft', features: ['Smart TV', 'Refrigerator', 'Safe', 'Work space'] }
  ];
  services = [
    { title: 'Free self parking', points: ['Space right outside your room', 'No reservations or fees', 'Easy late-night arrival', 'Well-lit parking area'], image: 'banner-3.avif', text: 'Park on site at no charge, with no reservation needed.' },
    { title: '24-hour front desk', points: ['Round-the-clock guest support', 'Quick check-in and check-out', 'Local directions and tips', 'Help whenever you need it'], image: 'cta.avif', text: 'Get help with check-in, check-out and directions at any hour.' },
    { title: 'Daily housekeeping', points: ['Fresh linens and towels', 'Tidy, well-kept rooms', 'Toiletries restocked on request', 'Attention to every detail'], image: 'amenity-1.webp', text: 'Fresh linens and towels, and a tidy room.' }
  ];
  nearby = [
    { name: 'Black Bear Diner', miles: 0.2 }, { name: 'Eastport Plaza', miles: 0.4 },
    { name: 'Fubonn Shopping Center', miles: 0.5 }, { name: 'HK Cafe', miles: 0.5 },
    { name: 'Portland Expo Center', miles: 12.5 }
  ];
  faqs = [
    { q: 'What are the check-in and check-out times?', a: 'Check-in is from 3:00 PM and check-out is by 11:00 AM.' },
    { q: 'Is parking free?', a: 'Yes, on-site self parking is free.' },
    { q: 'Can I bring a pet?', a: 'Please call the hotel before booking to confirm the pet policy.' },
    { q: 'Are accessible rooms available?', a: 'Call the front desk to ask about accessible rooms and features.' }
  ];
}