// PLACEHOLDER DETAILS — replace these placeholder values with the real ones when available.
const mapQuery =
  'Kalpvruksha Pure Veg Hotel, Chalisgaon Road, in front of Taluka Krushi Office, Bhadgaon, Maharashtra 424105';

export const site = {
  name: 'Kalpvruksha Pure Veg Hotel',
  nameMarathi: 'कल्पवृक्ष',
  tagline: 'Ghar jaisa swaad, har thali mein.',
  since: 0, // set real year
  address: {
    line1: 'Chalisgaon Road, in front of Taluka Krushi Office',
    city: 'Bhadgaon',
    state: 'Maharashtra',
    pin: '424105',
    country: 'India',
    mapQuery,
    mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  },
  phone: '+919209789192',
  phoneDisplay: '+91 92097 89192',
  email: 'kalpvrukshhotel@gmail.com',
  whatsapp: '919209789192',
  whatsappPrefill: 'Hi, I want to order from Kalpvruksha',
  timings: {
    weekdays: 'Mon – Sun · 8:00 AM – 10:30 PM',
    short: 'Open daily, 8 AM – 10:30 PM',
    table: [
      { days: 'Monday – Friday', hours: '8:00 AM – 10:30 PM' },
      { days: 'Saturday', hours: '8:00 AM – 11:00 PM' },
      { days: 'Sunday', hours: '8:00 AM – 11:00 PM' },
    ],
  },
  social: {
    instagram: '#',
    google: '#',
  },
  rating: { score: 0, count: 0, source: 'Google Reviews' },
  story:
    'At Kalpvruksha, we bring together the comfort of home-style cooking and the joy of a generous vegetarian meal. From familiar Maharashtrian favourites to much-loved Indian classics, every visit is an invitation to slow down, share the table and savour something made fresh.',
};

export const waOrderLink = () =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappPrefill)}`;

export const telLink = `tel:${site.phone}`;
