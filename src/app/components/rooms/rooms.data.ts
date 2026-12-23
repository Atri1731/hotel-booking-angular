const IMG = 'https://bestvaluepdx.psmtech.website/wp-content/uploads/2026/09/';
const photos = (files: string) => files.split(' ').map(file => IMG + file);

export interface Room {
  slug: string;
  name: string;
  tag: string;
  bed: string;
  guests: string;
  price: string;
  description: string;
  features: string[];
  photos: string[];
}

export const ROOMS: Room[] = [
  {
    slug: 'economy-queen',
    name: 'Economy Queen Room',
    tag: 'COMFORT STAY',
    bed: '1 Queen Bed',
    guests: 'Up to 2 Guests',
    price: '$109.99',
    description: 'A comfortable and practical room, ideal for solo travelers and couples looking for a relaxing stay.',
    features: ['Air Conditioning', 'Free WiFi', 'Microwave', 'Cable TV'],
    photos: photos('2.webp 3.avif 4.jpg 5.jpg 6.jpg 7.avif 1.jpg')
  },
  {
    slug: 'economy-king',
    name: 'Economy King Room',
    tag: 'GUEST FAVORITE',
    bed: '1 King Bed',
    guests: 'Up to 2 Guests',
    price: '$115.95',
    description: 'Enjoy extra sleeping space and a welcoming atmosphere in this comfortable king-bed accommodation.',
    features: ['Air Conditioning', 'Free WiFi', 'Microwave', 'Smart TV'],
    photos: photos('2.avif 3.jpg 4-1.jpg 5-1.jpg 6.avif 1.avif')
  },
  {
    slug: 'two-queen-beds',
    name: 'Economy Two Queen Beds',
    tag: 'FAMILY FRIENDLY',
    bed: '2 Queen Beds',
    guests: 'Up to 4 Guests',
    price: '$135.99',
    description: 'A convenient option for families and small groups, with comfortable space for up to four guests.',
    features: ['Air Conditioning', 'Free WiFi', 'Microwave', 'Smart TV'],
    photos: photos('2.jpg 3-1.jpg 4.avif 5.webp 6-1.jpg 1-1.jpg')
  }
];
