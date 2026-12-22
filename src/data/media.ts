// Single source of truth for all self-hosted image and video paths under /public/media.
// Swap any path here when replacing placeholder media with the client's real photos and videos.
export const media = {
  logo: '/media/images/kalpvruksha-logo.jpeg',
  // Hero photo, kitchen video & poster
  heroDesktop: '/media/images/hotel/kalpvruksha-hero-desktop.webp',
  heroMobile: '/media/images/hotel/kalpvruksha-hero-mobile.webp',
  kitchenVideo: '/media/videos/kitchen.mp4',
  kitchenPoster: '/media/images/kitchen-poster.jpg',

  // Signature dishes & menu
  thali: '/media/images/thali.jpg',
  misal: '/media/images/misal.jpg',
  dosa: '/media/images/dosa.jpg',
  paneer: '/media/images/paneer.jpg',
  paneerClay: '/media/images/paneer-clay.jpg',
  vadaPav: '/media/images/vada-pav.jpg',
  chai: '/media/images/chai.jpg',

  // Kitchen & spices
  spices: '/media/images/spices.jpg',
  spicesWide: '/media/images/spices-wide.jpg',
  spiceBowls: '/media/images/spice-bowls.jpg',
  chapati: '/media/images/chapati.jpg',
  chapatiRolling: '/media/images/chapati-rolling.jpg',
  streetCooking: '/media/images/street-cooking.jpg',

  // Original restaurant photographs (optimized WebP variants)
  hotelExterior: '/media/images/hotel/kalpvruksha-exterior.webp',
  hotelExteriorSrcSet:
    '/media/images/hotel/kalpvruksha-exterior-480.webp 480w, /media/images/hotel/kalpvruksha-exterior-768.webp 768w, /media/images/hotel/kalpvruksha-exterior-1200.webp 1200w, /media/images/hotel/kalpvruksha-exterior.webp 1600w',
  hotelDiningHall: '/media/images/hotel/kalpvruksha-dining-hall.webp',
  hotelDiningHallSrcSet:
    '/media/images/hotel/kalpvruksha-dining-hall-480.webp 480w, /media/images/hotel/kalpvruksha-dining-hall-768.webp 768w, /media/images/hotel/kalpvruksha-dining-hall-1200.webp 1200w, /media/images/hotel/kalpvruksha-dining-hall.webp 1600w',
  hotelDineIn: '/media/images/hotel/kalpvruksha-dine-in.webp',
  hotelDineInSrcSet:
    '/media/images/hotel/kalpvruksha-dine-in-480.webp 480w, /media/images/hotel/kalpvruksha-dine-in-768.webp 768w, /media/images/hotel/kalpvruksha-dine-in.webp 1200w',
  hotelInauguration: '/media/images/hotel/kalpvruksha-inauguration.webp',
  hotelInaugurationSrcSet:
    '/media/images/hotel/kalpvruksha-inauguration-480.webp 480w, /media/images/hotel/kalpvruksha-inauguration-768.webp 768w, /media/images/hotel/kalpvruksha-inauguration.webp 1200w',
  hotelSeating: '/media/images/hotel/kalpvruksha-dining-seating.webp',
  hotelSeatingSrcSet:
    '/media/images/hotel/kalpvruksha-dining-seating-768.webp 768w, /media/images/hotel/kalpvruksha-dining-seating.webp 1600w',
  hotelRibbon: '/media/images/hotel/kalpvruksha-ribbon-cutting-wide.webp',
  hotelRibbonSrcSet:
    '/media/images/hotel/kalpvruksha-ribbon-cutting-wide-768.webp 768w, /media/images/hotel/kalpvruksha-ribbon-cutting-wide.webp 1600w',
  hotelKitchenTeam: '/media/images/hotel/kalpvruksha-kitchen-team.webp',
  hotelKitchenTeamSrcSet:
    '/media/images/hotel/kalpvruksha-kitchen-team-768.webp 768w, /media/images/hotel/kalpvruksha-kitchen-team.webp 1600w',
  hotelBouquet: '/media/images/hotel/kalpvruksha-opening-bouquet.webp',
  hotelBouquetSrcSet:
    '/media/images/hotel/kalpvruksha-opening-bouquet-768.webp 768w, /media/images/hotel/kalpvruksha-opening-bouquet.webp 1600w',
  hotelGuests: '/media/images/hotel/kalpvruksha-opening-guests.webp',
  hotelGuestsSrcSet:
    '/media/images/hotel/kalpvruksha-opening-guests-768.webp 768w, /media/images/hotel/kalpvruksha-opening-guests.webp 1600w',
  hotelWallLogo: '/media/images/hotel/kalpvruksha-wall-logo.webp',
  hotelWallLogoSrcSet:
    '/media/images/hotel/kalpvruksha-wall-logo-768.webp 768w, /media/images/hotel/kalpvruksha-wall-logo.webp 1600w',
  hotelRoadSign: '/media/images/hotel/kalpvruksha-road-sign.webp',
  hotelRoadSignSrcSet:
    '/media/images/hotel/kalpvruksha-road-sign-768.webp 768w, /media/images/hotel/kalpvruksha-road-sign.webp 1600w',
  hotelGarden: '/media/images/hotel/kalpvruksha-garden-lights.webp',
  hotelGardenSrcSet:
    '/media/images/hotel/kalpvruksha-garden-lights-768.webp 768w, /media/images/hotel/kalpvruksha-garden-lights.webp 1200w',

  // Dining hall, family & service
  diningHall: '/media/images/dining-hall.jpg',
  diningHall2: '/media/images/dining-hall-2.jpg',
  interior: '/media/images/interior.jpg',
  family: '/media/images/family.jpg',
  familyMeal: '/media/images/family-meal.jpg',
  serving: '/media/images/serving.jpg',
  prayer: '/media/images/prayer.jpg',
  parcel: '/media/images/parcel.jpg',

  // Team
  cookElder: '/media/images/cook-elder.jpg',
  cookHome: '/media/images/cook-home.jpg',
  cookTrad: '/media/images/cook-trad.jpg',

  // Instagram strip
  igThali: '/media/images/ig-thali.jpg',
  igDosa: '/media/images/ig-dosa.jpg',
  igSpices: '/media/images/ig-spices.jpg',
  igVadaPav: '/media/images/ig-vada-pav.jpg',
  igFlatbread: '/media/images/ig-flatbread.jpg',
  igChai: '/media/images/ig-chai.jpg',
} as const;
