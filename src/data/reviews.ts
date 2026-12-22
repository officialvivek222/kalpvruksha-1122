export interface Review {
  author: string;
  initial: string;
  rating: number;
  text: string;
  when: string;
}

export const reviews: Review[] = [
  {
    author: 'Sample guest',
    initial: 'S',
    rating: 5,
    text: 'A comforting vegetarian meal, warm chapatis and all the flavours that make you want to linger a little longer.',
    when: 'Illustrative copy',
  },
  {
    author: 'Sample guest',
    initial: 'S',
    rating: 5,
    text: 'A lovely place to share a hearty thali and enjoy familiar Indian favourites around the table.',
    when: 'Illustrative copy',
  },
  {
    author: 'Sample guest',
    initial: 'S',
    rating: 5,
    text: 'Fresh, satisfying vegetarian food with the kind of homely comfort that turns lunch into a little occasion.',
    when: 'Illustrative copy',
  },
];
