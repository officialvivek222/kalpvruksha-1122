import { media } from '@/data/media';
import { site } from '@/data/site';

export { media };

export type GalleryCategory = 'Food' | 'Dining Hall' | 'Kitchen' | 'Hotel';

export interface GalleryItem {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  objectPosition?: string;
  alt: string;
  category: GalleryCategory;
  type?: 'image' | 'video';
  poster?: string;
  tall?: boolean;
}

export const gallery: GalleryItem[] = [
  {
    src: media.hotelExterior,
    srcSet: media.hotelExteriorSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1600,
    height: 900,
    alt: 'Kalpvruksha Pure Veg Hotel lit up at night, Bhadgaon',
    category: 'Hotel',
  },
  {
    src: '/media/images/dishes/paneer-butter-masala.jpg',
    alt: 'Paneer butter masala',
    category: 'Food',
    tall: true,
  },
  {
    src: media.hotelKitchenTeam,
    srcSet: media.hotelKitchenTeamSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1600,
    height: 1067,
    alt: 'Kitchen team at Kalpvruksha Pure Veg Hotel',
    category: 'Kitchen',
  },
  {
    src: media.hotelSeating,
    srcSet: media.hotelSeatingSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1600,
    height: 1067,
    objectPosition: '57% 60%',
    alt: 'Tables and chairs in the dining area at Kalpvruksha',
    category: 'Dining Hall',
    tall: true,
  },
  {
    src: '/media/images/dishes/cheese-paneer-tikka.jpg',
    alt: 'Paneer tikka from the tandoor',
    category: 'Food',
  },
  {
    src: media.hotelGarden,
    srcSet: media.hotelGardenSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1200,
    height: 1500,
    alt: 'Glowing lotus-petal lights in the garden',
    category: 'Hotel',
    tall: true,
  },
  {
    src: '/media/images/dishes/veg-pulao.jpg',
    alt: 'Vegetable pulao',
    category: 'Food',
  },
  {
    src: media.hotelDineIn,
    srcSet: media.hotelDineInSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1200,
    height: 900,
    alt: 'Sofa seating at Kalpvruksha Pure Veg Hotel',
    category: 'Dining Hall',
  },
  {
    src: media.kitchenVideo,
    alt: 'Video: flames leaping as a dish is tossed on the stove',
    category: 'Kitchen',
    type: 'video',
    poster: media.kitchenPoster,
  },
  {
    src: '/media/images/dishes/dal-tadka.jpg',
    alt: 'Dal tadka with red chillies',
    category: 'Food',
  },
  {
    src: media.hotelWallLogo,
    srcSet: media.hotelWallLogoSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1600,
    height: 1067,
    alt: 'Kalpvruksha logo on the dining hall wall',
    category: 'Hotel',
  },
  {
    src: '/media/images/dishes/veg-hakka-noodles.jpg',
    alt: 'Vegetable hakka noodles',
    category: 'Food',
  },
  {
    src: media.hotelRoadSign,
    srcSet: media.hotelRoadSignSrcSet,
    sizes: '(max-width: 1023px) 600px, 640px',
    width: 1600,
    height: 1067,
    alt: 'Lit Kalpvruksha Veg Hotel sign board on Chalisgaon Road',
    category: 'Hotel',
  },
  {
    src: '/media/images/dishes/hara-bhara-kabab.jpg',
    alt: 'Hara bhara kababs with onion rings',
    category: 'Food',
  },
  {
    src: '/media/images/dishes/gulab-jamun-2-pcs.jpg',
    alt: 'Two gulab jamuns in syrup',
    category: 'Food',
  },
];

export interface InstagramPhoto {
  src: string;
  alt: string;
  link: string;
}

export const instagramStrip: InstagramPhoto[] = [
  {
    src: '/media/images/dishes/veg-dum-biryani.jpg',
    alt: 'Vegetable dum biryani',
    link: site.social.instagram,
  },
  {
    src: '/media/images/dishes/palak-paneer.jpg',
    alt: 'Palak paneer',
    link: site.social.instagram,
  },
  {
    src: '/media/images/dishes/veg-manchow.jpg',
    alt: 'Veg manchow soup',
    link: site.social.instagram,
  },
  {
    src: '/media/images/dishes/butter-naan.jpg',
    alt: 'Butter naan',
    link: site.social.instagram,
  },
  {
    src: '/media/images/dishes/strawberry-shake.jpg',
    alt: 'Strawberry shake',
    link: site.social.instagram,
  },
  {
    src: '/media/images/dishes/masala-papad.jpg',
    alt: 'Masala papad',
    link: site.social.instagram,
  },
];
