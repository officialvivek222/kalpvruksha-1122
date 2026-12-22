import { media } from '@/data/media';

export type DishTag = 'Bestseller' | 'Recommendation';

export interface Dish {
  name: string;
  marathi?: string;
  description: string;
  price: number | string;
  tags?: DishTag[];
  image?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  marathi?: string;
  image: string;
  dishes: Dish[];
}

const rice = '/media/images/ig-thali.jpg';
const paneer = media.paneer;
const bread = media.chapati;
const dosa = media.dosa;
const salad = media.spiceBowls;
const dessert = media.thali;
const noodles = media.igThali;
const soup = media.spicesWide;
const shake = media.chai;

export const menu: MenuCategory[] = [
  {
    id: 'rice', label: 'Rice', marathi: 'राइस', image: '/media/images/dishes/veg-pulao.jpg',
    dishes: [
      { name: 'Steam Rice', marathi: 'स्टिम राईस', description: 'Steamed rice', price: '99/-', image: '/media/images/dishes/steam-rice.jpg' },
      { name: 'Jeera Rice Half', marathi: 'जिरा राईस हाफ', description: 'Half portion cumin rice', price: '75/-', image: '/media/images/dishes/jeera-rice-half.jpg' },
      { name: 'Jeera Rice Full', marathi: 'जिरा राईस फुल', description: 'Full portion cumin rice', price: '110/-', image: '/media/images/dishes/jeera-rice-full.jpg' },
      { name: 'Veg Pulao', marathi: 'व्हेज पुलाव', description: 'Vegetable pulao', price: '180/-', image: '/media/images/dishes/veg-pulao.jpg' },
      { name: 'Tawa Pulao', marathi: 'तवा पुलाव', description: 'Spiced tawa pulao', price: '190/-', image: '/media/images/dishes/tawa-pulao.jpg' },
      { name: 'Veg. Dum Biryani', marathi: 'व्हेज दम बिर्याणी', description: 'Vegetable dum biryani', price: '220/-', tags: ['Recommendation'], image: '/media/images/dishes/veg-dum-biryani.jpg' },
      { name: 'Veg. Hyderabadi Biryani', marathi: 'व्हेज हैदराबाद बिर्याणी', description: 'Hyderabadi vegetable biryani', price: '220/-', tags: ['Recommendation'], image: '/media/images/dishes/veg-hyderabadi-biryani.jpg' },
      { name: 'Daal Khichadi', marathi: 'दाल खिचडी', description: 'Dal rice khichadi', price: '130/-', image: '/media/images/dishes/daal-khichadi.jpg' },
      { name: 'Double Daal Tadka Masala Khichadi', marathi: 'डबल दाल तडका मसाला खिचडी', description: 'Double dal tadka masala khichadi', price: '170/-', tags: ['Recommendation'], image: '/media/images/dishes/double-daal-tadka-masala-khichadi.jpg' },
      { name: 'Veg. Fried Rice', marathi: 'व्हेज फ्राईड राईस', description: 'Vegetable fried rice', price: '140/-', image: '/media/images/dishes/veg-fried-rice.jpg' },
      { name: 'Schezwan Fried Rice', marathi: 'शिजवान फ्राईड राईस', description: 'Schezwan vegetable fried rice', price: '160/-', image: '/media/images/dishes/schezwan-fried-rice.jpg' },
      { name: 'Triple Fried Rice', marathi: 'ट्रिपल फ्राईड राईस', description: 'Triple fried rice', price: '210/-', image: '/media/images/dishes/triple-fried-rice.jpg' },
      { name: 'Manchurian Rice', marathi: 'मन्चुरीयन राईस', description: 'Manchurian rice', price: '180/-', image: '/media/images/dishes/manchurian-rice.jpg' },
    ],
  },
  {
    id: 'tandoori-combo', label: 'Tandoori Combo', marathi: 'तंदूरी कॉम्बो', image: '/media/images/dishes/chur-chur-naan-with-daal-makhani.jpg',
    dishes: [
      { name: 'Chole Kulche', marathi: 'छोले कुलचे', description: 'Chole with kulcha', price: '180/-', tags: ['Recommendation'], image: '/media/images/dishes/chole-kulche.jpg' },
      { name: 'Daal Makhani with Laccha Paratha', marathi: 'दाल मखनी विथ लच्छा पराठा', description: 'Dal makhani with laccha paratha', price: '200/-', tags: ['Recommendation'], image: '/media/images/dishes/daal-makhani-with-laccha-paratha.jpg' },
      { name: 'Chur Chur Naan with Daal Makhani', marathi: 'चुर चुर नान विथ दाल मखनी', description: 'Chur chur naan with dal makhani', price: '220/-', tags: ['Recommendation'], image: '/media/images/dishes/chur-chur-naan-with-daal-makhani.jpg' },
      { name: 'All Serve with Butter Milk & Laccha Onion', marathi: 'ऑल सर्व विथ बटर मिल्क & लच्छा ओनीयन', description: 'Butter milk and laccha onion', price: 'As per order', image: '/media/images/dishes/all-serve-with-butter-milk-laccha-onion.jpg' },
    ],
  },
  {
    id: 'dal', label: 'Dal', marathi: 'दाल', image: '/media/images/dishes/dal-tadka.jpg',
    dishes: [
      { name: 'Dal Fry', marathi: 'दाल फ्राय', description: 'Fried dal', price: '110/-', image: '/media/images/dishes/dal-fry.jpg' },
      { name: 'Dal Tadka', marathi: 'दाल तडका', description: 'Tempered dal', price: '120/-', image: '/media/images/dishes/dal-tadka.jpg' },
      { name: 'Dal Makhani', marathi: 'दाल मखनी', description: 'Creamy black lentils', price: '160/-', tags: ['Recommendation'], image: '/media/images/dishes/dal-makhani.jpg' },
      { name: 'Kolhapuri Dal', marathi: 'कोल्हापुरी दाल', description: 'Kolhapuri-style dal', price: '200/-', image: '/media/images/dishes/kolhapuri-dal.jpg' },
    ],
  },
  {
    id: 'salad', label: 'Salad', marathi: 'सलाद', image: '/media/images/dishes/green-salad.jpg',
    dishes: [
      { name: 'Green Salad', marathi: 'ग्रीन सलाद', description: 'Fresh green salad', price: '60/-', image: '/media/images/dishes/green-salad.jpg' },
      { name: 'Cucumber Salad', marathi: 'कुकुम्बर सलाद', description: 'Fresh cucumber salad', price: '85/-', image: '/media/images/dishes/cucumber-salad.jpg' },
    ],
  },
  {
    id: 'papad', label: 'Papad', marathi: 'पापड', image: '/media/images/dishes/masala-papad.jpg',
    dishes: [
      { name: 'Fry Papad', marathi: 'फ्राय पापड', description: 'Fried papad', price: '20/-', image: '/media/images/dishes/fry-papad.jpg' },
      { name: 'Roasted Papad', marathi: 'टोटेड पापड', description: 'Roasted papad', price: '20/-', image: '/media/images/dishes/roasted-papad.jpg' },
      { name: 'Masala Papad', marathi: 'मसाला पापड', description: 'Masala papad', price: '30/-', image: '/media/images/dishes/masala-papad.jpg' },
      { name: 'Nagaali Papad', marathi: 'नागली पापड', description: 'Nagaali papad', price: '30/-' },
      { name: 'Nagaali Masala Papad', marathi: 'नागली मसाला पापड', description: 'Nagaali masala papad', price: '35/-' },
      { name: 'Rumali Khakra', marathi: 'रुमाली खाकरा', description: 'Rumali khakra', price: '150/-', image: '/media/images/dishes/rumali-khakra.jpg' },
      { name: 'Sindhi Papad', marathi: 'सिंधी पापड', description: 'Sindhi papad', price: '45/-', image: '/media/images/dishes/sindhi-papad.jpg' },
    ],
  },
  {
    id: 'raita', label: 'Raita', marathi: 'रायता', image: '/media/images/dishes/boondi-raita.jpg',
    dishes: [
      { name: 'Veg Raita', marathi: 'व्हेज रायता', description: 'Vegetable raita', price: '85/-', image: '/media/images/dishes/veg-raita.jpg' },
      { name: 'Boondi Raita', marathi: 'बूंदी रायता', description: 'Boondi raita', price: '90/-', image: '/media/images/dishes/boondi-raita.jpg' },
      { name: 'Pineapple Raita', marathi: 'पाइनॅपल रायता', description: 'Pineapple raita', price: '130/-', image: '/media/images/dishes/pineapple-raita.jpg' },
      { name: 'Plain Chaas', marathi: 'प्लेन छास', description: 'Plain buttermilk', price: '30/-', image: '/media/images/dishes/plain-chaas.jpg' },
      { name: 'Masala Chaas', marathi: 'मसाला छास', description: 'Masala buttermilk', price: '40/-', image: '/media/images/dishes/masala-chaas.jpg' },
      { name: 'Sweet Lassi', marathi: 'स्वीट लस्सी', description: 'Sweet lassi', price: '85/-', image: '/media/images/dishes/sweet-lassi.jpg' },
    ],
  },
  {
    id: 'sweets', label: 'Sweet Dessert', marathi: 'गोड पदार्थ', image: '/media/images/dishes/gulab-jamun-2-pcs.jpg',
    dishes: [
      { name: 'Gulab Jamun / 2 pcs', marathi: 'गुलाब जामुन', description: 'Two gulab jamun', price: '65/-', image: '/media/images/dishes/gulab-jamun-2-pcs.jpg' },
      { name: 'Hot Gulab Jamun', marathi: 'हॉट गुलाब जामुन', description: 'Hot gulab jamun', price: '75/-', image: '/media/images/dishes/hot-gulab-jamun.jpg' },
      { name: 'Vanila Ice Cream', marathi: 'व्हॅनिला आइसक्रीम', description: 'Vanilla ice cream', price: 'As per order', image: '/media/images/dishes/vanila-ice-cream.jpg' },
      { name: 'Strawberry Ice Cream', marathi: 'स्ट्रॉबेरी आइसक्रीम', description: 'Strawberry ice cream', price: 'As per order', image: '/media/images/dishes/strawberry-ice-cream.jpg' },
      { name: 'Chocolate Ice Cream', marathi: 'चॉकलेट आइसक्रीम', description: 'Chocolate ice cream', price: 'As per order', image: '/media/images/dishes/chocolate-ice-cream.jpg' },
    ],
  },
  {
    id: 'noodles', label: 'Noodles', marathi: 'नूडल्स', image: '/media/images/dishes/veg-hakka-noodles.jpg',
    dishes: [
      { name: 'Veg. Hakka Noodles', marathi: 'व्हेज हक्का नूडल्स', description: 'Vegetable Hakka noodles', price: '160/-', image: '/media/images/dishes/veg-hakka-noodles.jpg' },
      { name: 'Singapuri Noodles', marathi: 'सिंगापुरी नूडल्स', description: 'Singapore-style noodles', price: '170/-', image: '/media/images/dishes/singapuri-noodles.jpg' },
      { name: 'Schezwan Noodles', marathi: 'शिजवान नूडल्स', description: 'Schezwan noodles', price: '180/-', image: '/media/images/dishes/schezwan-noodles.jpg' },
      { name: 'Veg. Chowmein', marathi: 'व्हेज चावमीन', description: 'Vegetable chowmein', price: '150/-', image: '/media/images/dishes/veg-chowmein.jpg' },
      { name: 'Manchurian Noodles', marathi: 'मन्चुरियन नूडल्स', description: 'Manchurian noodles', price: '190/-', tags: ['Recommendation'], image: '/media/images/dishes/manchurian-noodles.jpg' },
    ],
  },
  {
    id: 'bread', label: 'Indian Bread', marathi: 'ब्रेड', image: '/media/images/dishes/butter-naan.jpg',
    dishes: [
      { name: 'Tandoori Roti', marathi: 'तंदुरी रोटी', description: 'Tandoori roti', price: '25/-', image: '/media/images/dishes/tandoori-roti.jpg' },
      { name: 'Tandoori Butter Roti', marathi: 'तंदुरी बटर रोटी', description: 'Tandoori butter roti', price: '30/-', image: '/media/images/dishes/tandoori-butter-roti.jpg' },
      { name: 'Tawa Roti', marathi: 'तवा रोटी', description: 'Tawa roti', price: '15/-', image: '/media/images/dishes/tawa-roti.jpg' },
      { name: 'Tawa Butter Roti', marathi: 'तवा बटर रोटी', description: 'Tawa butter roti', price: '20/-', image: '/media/images/dishes/tawa-butter-roti.jpg' },
      { name: 'Bajri Bhakri', marathi: 'बाजरी भाकरी', description: 'Bajra bhakri', price: '25/-', image: '/media/images/dishes/bajri-bhakri.jpg' },
      { name: 'Missi Roti (Masala Roti)', marathi: 'मिसी रोटी (मसाला रोटी)', description: 'Masala missi roti', price: '65/-', image: '/media/images/dishes/missi-roti-masala-roti.jpg' },
      { name: 'Naan', marathi: 'नान', description: 'Plain naan', price: '40/-', image: '/media/images/dishes/naan.jpg' },
      { name: 'Butter Naan', marathi: 'बटर नान', description: 'Butter naan', price: '45/-', image: '/media/images/dishes/butter-naan.jpg' },
      { name: 'Plain Kulcha', marathi: 'प्लेन कुलचा', description: 'Plain kulcha', price: '55/-', image: '/media/images/dishes/plain-kulcha.jpg' },
      { name: 'Butter Kulcha', marathi: 'बटर कुलचा', description: 'Butter kulcha', price: '60/-', image: '/media/images/dishes/butter-kulcha.jpg' },
      { name: 'Stuffed Paratha', marathi: 'स्टफ पराठा', description: 'Stuffed paratha', price: '70/-', image: '/media/images/dishes/stuffed-paratha.jpg' },
      { name: 'Garlic Naan', marathi: 'गार्लिक नान', description: 'Garlic naan', price: '60/-', image: '/media/images/dishes/garlic-naan.jpg' },
      { name: 'Butter Garlic Naan', marathi: 'बटर गार्लिक नान', description: 'Butter garlic naan', price: '70/-', image: '/media/images/dishes/butter-garlic-naan.jpg' },
      { name: 'Masala Kulcha', marathi: 'मसाला कुलचा', description: 'Masala kulcha', price: '70/-', image: '/media/images/dishes/masala-kulcha.jpg' },
      { name: 'Chilli Garlic Naan', marathi: 'चिली गार्लिक नान', description: 'Chilli garlic naan', price: '60/-', image: '/media/images/dishes/chilli-garlic-naan.jpg' },
      { name: 'Paneer Stuffed Kulcha', marathi: 'पनीर स्टफ कुलचा', description: 'Paneer stuffed kulcha', price: '80/-', tags: ['Recommendation'], image: '/media/images/dishes/paneer-stuffed-kulcha.jpg' },
      { name: 'Lachha Paratha', marathi: 'लच्छा पराठा', description: 'Lachha paratha', price: '45/-', image: '/media/images/dishes/lachha-paratha.jpg' },
      { name: 'Chatpata Pudina Paratha', marathi: 'चटपटा पुदिना पराठा', description: 'Spicy mint paratha', price: '60/-', tags: ['Recommendation'], image: '/media/images/dishes/chatpata-pudina-paratha.jpg' },
      { name: 'Tandoori Bread Basket', marathi: 'तंदूरी ब्रेड बास्केट', description: 'Assorted tandoori breads', price: '250/-', image: '/media/images/dishes/tandoori-bread-basket.jpg' },
      { name: 'Bread Basket', marathi: 'ब्रेड बास्केट', description: 'Butter roti, butter naan, missi roti, lachha paratha, garlic naan, stuffed kulcha', price: '250/-', image: '/media/images/dishes/bread-basket.jpg' },
    ],
  },
  {
    id: 'main-course', label: 'Main Course', marathi: 'मुख्य पदार्थ', image: '/media/images/dishes/paneer-butter-masala.jpg',
    dishes: [
      { name: 'Shev Bhaji', marathi: 'शेवभाजी', description: 'Shev bhaji', price: '110/-', image: '/media/images/dishes/shev-bhaji.jpg' },
      { name: 'Dudh Shevbhaji', marathi: 'दूध शेवभाजी', description: 'Milk sev bhaji', price: '140/-', image: '/media/images/dishes/dudh-shevbhaji.jpg' },
      { name: 'Shev Latpat', marathi: 'शेव लटपट', description: 'Shev latpat', price: '120/-', image: '/media/images/dishes/shev-latpat.jpg' },
      { name: 'Sev Tamatar', marathi: 'शेव टमाटर', description: 'Sev tomato curry', price: '130/-', image: '/media/images/dishes/sev-tamatar.jpg' },
      { name: 'Bhendi Masala', marathi: 'भेंडी मसाला', description: 'Bhindi masala', price: '140/-', image: '/media/images/dishes/bhendi-masala.jpg' },
      { name: 'Bhendi Fry', marathi: 'भेंडी फ्राय', description: 'Fried okra', price: '120/-', image: '/media/images/dishes/bhendi-fry.jpg' },
      { name: 'Bengan Bharta', marathi: 'बैंगन भरता', description: 'Baingan bharta', price: '150/-', image: '/media/images/dishes/bengan-bharta.jpg' },
      { name: 'Bengan Masala', marathi: 'बैंगन मसाला', description: 'Baingan masala', price: '140/-', image: '/media/images/dishes/bengan-masala.jpg' },
      { name: 'Panner Angara', marathi: 'पनीर अंगारा', description: 'Paneer angara', price: '260/-', tags: ['Recommendation'], image: '/media/images/dishes/panner-angara.jpg' },
      { name: 'Paneer Bhurji', marathi: 'पनीर भुरजी', description: 'Paneer bhurji', price: '265/-', image: '/media/images/dishes/paneer-bhurji.jpg' },
      { name: 'Paneer Lababdar', marathi: 'पनीर लबाबदार', description: 'Paneer lababdar', price: '250/-', image: '/media/images/dishes/paneer-lababdar.jpg' },
      { name: 'Paneer Butter Masala', marathi: 'पनीर बटर मसाला', description: 'Paneer butter masala', price: '220/-', image: '/media/images/dishes/paneer-butter-masala.jpg' },
      { name: 'Paneer Tikka Masala', marathi: 'पनीर टिक्का मसाला', description: 'Paneer tikka masala', price: '265/-', tags: ['Recommendation'], image: '/media/images/dishes/paneer-tikka-masala.jpg' },
      { name: 'Paneer Kadai', marathi: 'पनीर कडाई', description: 'Kadai paneer', price: '275/-', image: '/media/images/dishes/paneer-kadai.jpg' },
      { name: 'Palak Paneer', marathi: 'पालक पनीर', description: 'Spinach paneer', price: '200/-', image: '/media/images/dishes/palak-paneer.jpg' },
      { name: 'Paneer Lucknowi Tawa', marathi: 'पनीर लखनवी तवा', description: 'Lucknowi paneer tawa', price: '285/-', image: '/media/images/dishes/paneer-lucknowi-tawa.jpg' },
      { name: 'Veg. Tawa Masala', marathi: 'व्हेज तवा मसाला', description: 'Vegetable tawa masala', price: '185/-', image: '/media/images/dishes/veg-tawa-masala.jpg' },
      { name: 'Veg Kolhapuri', marathi: 'व्हेज कोल्हापुरी', description: 'Kolhapuri vegetable curry', price: '180/-', image: '/media/images/dishes/veg-kolhapuri.jpg' },
      { name: 'Mix Veg.', marathi: 'मिक्स व्हेज', description: 'Mixed vegetables', price: '160/-', image: '/media/images/dishes/mix-veg.jpg' },
      { name: 'Veg. Diwani Handi', marathi: 'व्हेज दिवानी हंडी', description: 'Diwani handi vegetable curry', price: '200/-', tags: ['Recommendation'], image: '/media/images/dishes/veg-diwani-handi.jpg' },
      { name: 'Shahi Paneer', marathi: 'शाही पनीर', description: 'Shahi paneer', price: '260/-', image: '/media/images/dishes/shahi-paneer.jpg' },
      { name: 'Kaju Masala', marathi: 'काजू मसाला', description: 'Cashew masala', price: '230/-', tags: ['Recommendation'], image: '/media/images/dishes/kaju-masala.jpg' },
      { name: 'Malai Kofta (Sweet)', marathi: 'मलाई कोफ्ता', description: 'Sweet malai kofta', price: '240/-', image: '/media/images/dishes/malai-kofta-sweet.jpg' },
      { name: 'Cheese Angoori Kofta', marathi: 'चीज अंगूरी कोफ्ता', description: 'Cheese angoori kofta', price: '280/-', image: '/media/images/dishes/cheese-angoori-kofta.jpg' },
      { name: 'Mutter Paneer Masala', marathi: 'मटर पनीर मसाला', description: 'Mutter paneer masala', price: '220/-', image: '/media/images/dishes/mutter-paneer-masala.jpg' },
      { name: 'Mix Veg Makhanwala', marathi: 'मिक्स व्हेज माखनवाला', description: 'Mixed vegetables makhanwala', price: '200/-', image: '/media/images/dishes/mix-veg-makhanwala.jpg' },
      { name: 'Paneer Lazeez', marathi: 'पनीर लजीज', description: 'Paneer lazeez', price: '260/-', image: '/media/images/dishes/paneer-lazeez.jpg' },
      { name: 'Jeera Aloo', marathi: 'जिरा आलू', description: 'Cumin potatoes', price: '120/-', image: '/media/images/dishes/jeera-aloo.jpg' },
      { name: 'Kaju curry', marathi: 'काजू करी', description: 'Cashew curry', price: '210/-', image: '/media/images/dishes/kaju-curry.jpg' },
      { name: 'Peri Peri Chap Masala', marathi: 'पेरी पेरी चाप मसाला', description: 'Peri peri chaap masala', price: '260/-', tags: ['Recommendation'], image: '/media/images/dishes/peri-peri-chap-masala.jpg' },
      { name: 'Soya Chap Masala', marathi: 'सोया चाप मसाला', description: 'Soya chaap masala', price: '240/-', image: '/media/images/dishes/soya-chap-masala.jpg' },
      { name: 'Paneer Khurchan', marathi: 'पनीर खुर्चन', description: 'Paneer khurchan', price: '250/-', image: '/media/images/dishes/paneer-khurchan.jpg' },
      { name: 'Kalpvruksha Special', marathi: 'कल्पवृक्ष स्पेशल', description: 'Kalpvruksha house special', price: '300/-', tags: ['Recommendation', 'Bestseller'] },
    ],
  },
  {
    id: 'shake', label: 'Shake', marathi: 'शेक', image: '/media/images/dishes/strawberry-shake.jpg',
    dishes: [
      { name: 'Vanila Shake', marathi: 'व्हॅनिला शेक', description: 'Vanilla shake', price: '119/-', image: '/media/images/dishes/vanila-shake.jpg' },
      { name: 'Chocolate Shake', marathi: 'चॉकलेट शेक', description: 'Chocolate shake', price: '129/-', image: '/media/images/dishes/chocolate-shake.jpg' },
      { name: 'Strawberry Shake', marathi: 'स्ट्रॉबेरी शेक', description: 'Strawberry shake', price: '139/-', image: '/media/images/dishes/strawberry-shake.jpg' },
      { name: 'Oreo Shake', marathi: 'ओरियो शेक', description: 'Oreo shake', price: '149/-', image: '/media/images/dishes/oreo-shake.jpg' },
      { name: 'Oreo Strawberry Shake', marathi: 'ओरियो स्ट्रॉबेरी शेक', description: 'Oreo strawberry shake', price: '159/-', tags: ['Recommendation'], image: '/media/images/dishes/oreo-strawberry-shake.jpg' },
    ],
  },
  {
    id: 'beverage', label: 'Beverage', marathi: 'पेय', image: '/media/images/dishes/classic-mint-mojito.jpg',
    dishes: [
      { name: 'Classic Mint Mojito', marathi: 'क्लासिक मिंट मोजीतो', description: 'Classic mint mojito', price: '130/-', image: '/media/images/dishes/classic-mint-mojito.jpg' },
      { name: 'Blue Lagoon', marathi: 'ब्लू लगून', description: 'Blue lagoon cooler', price: '140/-', image: '/media/images/dishes/blue-lagoon.jpg' },
      { name: 'Watermelon', marathi: 'वाटरमेलन', description: 'Watermelon cooler', price: '130/-', image: '/media/images/dishes/watermelon.jpg' },
      { name: 'Cran berry', marathi: 'क्रॅन बेरी', description: 'Cranberry drink', price: '140/-', image: '/media/images/dishes/cran-berry.jpg' },
    ],
  },
  {
    id: 'tasty-tandoor', label: 'Tasty Tandoor', marathi: 'टेस्टी तंदूर', image: '/media/images/dishes/cheese-paneer-tikka.jpg',
    dishes: [
      { name: 'Tandoory Paneer Tikka', marathi: 'तंदूरी पनीर टिक्का', description: 'Tandoori paneer tikka', price: '250/-', image: '/media/images/dishes/tandoory-paneer-tikka.jpg' },
      { name: 'Peri Peri Paneer Tikka', marathi: 'पेरी पेरी पनीर टिक्का', description: 'Peri peri paneer tikka', price: '270/-', tags: ['Recommendation'], image: '/media/images/dishes/peri-peri-paneer-tikka.jpg' },
      { name: 'Afghani Paneer Tikka', marathi: 'अफगाणी पनीर टिक्का', description: 'Afghani paneer tikka', price: '270/-', image: '/media/images/dishes/afghani-paneer-tikka.jpg' },
      { name: 'Banjara Paneer Tikka', marathi: 'बंजारा पनीर टिक्का', description: 'Banjara paneer tikka', price: '290/-', image: '/media/images/dishes/banjara-paneer-tikka.jpg' },
      { name: 'Hariyani Paneer Tikka', marathi: 'हरियाणी पनीर टिक्का', description: 'Haryani paneer tikka', price: '270/-', image: '/media/images/dishes/hariyani-paneer-tikka.jpg' },
      { name: 'Paneer Kalimiri Tikka', marathi: 'पनीर कालिमिरी टिक्का', description: 'Paneer kalimiri tikka', price: '290/-', image: '/media/images/dishes/paneer-kalimiri-tikka.jpg' },
      { name: 'Nimbu Lasooni Paneer Tikka', marathi: 'निंबु लसूनी पनीर टिक्का', description: 'Lemon garlic paneer tikka', price: '290/-', tags: ['Recommendation'], image: '/media/images/dishes/nimbu-lasooni-paneer-tikka.jpg' },
      { name: 'Cheese Paneer Tikka', marathi: 'चिज पनीर टिक्का', description: 'Cheese paneer tikka', price: '310/-', image: '/media/images/dishes/cheese-paneer-tikka.jpg' },
      { name: 'Multani Mushroom Tikka', marathi: 'मुल्तानी मशरूम टिक्का', description: 'Multani mushroom tikka', price: '240/-', image: '/media/images/dishes/multani-mushroom-tikka.jpg' },
      { name: 'Veg Seekh Kabab', marathi: 'व्हेज सीक कबाब', description: 'Vegetable seekh kebab', price: '240/-', image: '/media/images/dishes/veg-seekh-kabab.jpg' },
      { name: 'Achari Paneer Tikka', marathi: 'आचारी पनीर टिक्का', description: 'Pickle-spiced paneer tikka', price: '250/-', image: '/media/images/dishes/achari-paneer-tikka.jpg' },
      { name: 'Soya Tandoor Chap', marathi: 'सोया तंदूर चाप', description: 'Soya tandoor chaap', price: '200/-', image: '/media/images/dishes/soya-tandoor-chap.jpg' },
      { name: 'Afghani Chaap', marathi: 'अफगाणी चाप', description: 'Afghani chaap', price: '250/-', image: '/media/images/dishes/afghani-chaap.jpg' },
      { name: 'Malai Soya Chaap', marathi: 'मलाई सोया चाप', description: 'Malai soya chaap', price: '230/-', image: '/media/images/dishes/malai-soya-chaap.jpg' },
      { name: 'Hara bhara Kabab', marathi: 'हराभरा कबाब', description: 'Hara bhara kabab', price: '170/-', image: '/media/images/dishes/hara-bhara-kabab.jpg' },
      { name: 'Dahi Kabab', marathi: 'दही कबाब', description: 'Dahi kabab', price: '200/-', image: '/media/images/dishes/dahi-kabab.jpg' },
      { name: 'Cheez Kabab', marathi: 'चिज कबाब', description: 'Cheese kabab', price: '200/-', tags: ['Recommendation'], image: '/media/images/dishes/cheez-kabab.jpg' },
      { name: 'Kalpvruksha Special Platter', marathi: 'कल्पवृक्ष स्पेशल प्लॅटर', description: 'Kalpvruksha special tandoor platter', price: '350/-' },
    ],
  },
  {
    id: 'sizzler', label: 'Sizzler', marathi: 'सिजलर', image: '/media/images/dishes/chinese-sizzler.jpg',
    dishes: [
      { name: 'Chinese Sizzler', marathi: 'चायनिज सिजलर', description: 'Chinese-style sizzler', price: '300/-', tags: ['Recommendation'], image: '/media/images/dishes/chinese-sizzler.jpg' },
      { name: 'Kalpvruksha Special', marathi: 'कल्पवृक्ष स्पेशल', description: 'Kalpvruksha special sizzler', price: '350/-', tags: ['Recommendation'] },
    ],
  },
  {
    id: 'soup', label: 'Soup', marathi: 'सूप', image: '/media/images/dishes/cream-tomato.jpg',
    dishes: [
      { name: 'Veg Manchow', marathi: 'व्हेज मंचाव', description: 'Vegetable manchow soup', price: '130/-', image: '/media/images/dishes/veg-manchow.jpg' },
      { name: 'Lemon Coriander', marathi: 'लिमन कोरीएंटर', description: 'Lemon coriander soup', price: '130/-', image: '/media/images/dishes/lemon-coriander.jpg' },
      { name: 'Veg Hot & Sour', marathi: 'व्हेज हॉट & सौर', description: 'Vegetable hot and sour soup', price: '130/-', image: '/media/images/dishes/veg-hot-sour.jpg' },
      { name: 'Tomato Soup', marathi: 'टोमॅटो सूप', description: 'Tomato soup', price: '130/-', image: '/media/images/dishes/tomato-soup.jpg' },
      { name: 'Veg Sweet Corn', marathi: 'व्हेज स्वीट कॉर्न', description: 'Vegetable sweet corn soup', price: '150/-', image: '/media/images/dishes/veg-sweet-corn.jpg' },
      { name: 'Cream & Tomato', marathi: 'क्रीम & टोमॅटो', description: 'Cream of tomato soup', price: '150/-', tags: ['Recommendation'], image: '/media/images/dishes/cream-tomato.jpg' },
    ],
  },
  {
    id: 'chinese-starter', label: 'Chinese Starter', marathi: 'चायनिज स्टार्टर', image: '/media/images/dishes/paneer-chilli-dry.jpg',
    dishes: [
      { name: 'Soyabean Chilli', marathi: 'सोयाबीन चिली', description: 'Chilli soybean', price: '140/-', image: '/media/images/dishes/soyabean-chilli.jpg' },
      { name: 'Paneer 65', marathi: 'पनीर 65', description: 'Paneer 65', price: '220/-', image: '/media/images/dishes/paneer-65.jpg' },
      { name: 'Paneer Sathe', marathi: 'पनीर साटे', description: 'Paneer satay', price: '220/-', tags: ['Recommendation'], image: '/media/images/dishes/paneer-sathe.jpg' },
      { name: 'French Fries - Peri Peri', marathi: 'फ्रेंच फ्राईज - पेरी पेरी', description: 'Peri peri french fries', price: '140/-', image: '/media/images/dishes/french-fries-peri-peri.jpg' },
      { name: 'Corn Crispy', marathi: 'कॉर्न क्रिस्पी', description: 'Crispy corn', price: '160/-', image: '/media/images/dishes/corn-crispy.jpg' },
      { name: 'Cheese bowl', marathi: 'चिज बाऊल', description: 'Cheese bowl', price: '240/-' },
      { name: 'Chinese Bhel', marathi: 'चायनिज भेल', description: 'Chinese bhel', price: '180/-', image: '/media/images/dishes/chinese-bhel.jpg' },
      { name: 'Veg.Manchurian Dry/Gravy', marathi: 'व्हेज मन्चुरियन ड्राय/ग्रेव्ही', description: 'Dry or gravy vegetable manchurian', price: '150/-', image: '/media/images/dishes/veg-manchurian-dry-gravy.jpg' },
      { name: 'Veg.Crispy Crunchy', marathi: 'व्हेज क्रिस्पी क्रंची', description: 'Crispy crunchy vegetables', price: '165/-', image: '/media/images/dishes/veg-crispy-crunchy.jpg' },
      { name: 'Paneer Chilli Dry', marathi: 'पनीर चिल्ली ड्राय', description: 'Paneer chilli dry', price: '240/-', image: '/media/images/dishes/paneer-chilli-dry.jpg' },
      { name: 'Paneer Salt & Pepper', marathi: 'पनीर सॉल्ट & पेपर', description: 'Paneer salt and pepper', price: '260/-', tags: ['Recommendation'], image: '/media/images/dishes/paneer-salt-pepper.jpg' },
      { name: 'Paneer Koliwada', marathi: 'पनीर कोळीवाडा', description: 'Paneer koliwada', price: '285/-', image: '/media/images/dishes/paneer-koliwada.jpg' },
      { name: 'Chilly Potato', marathi: 'चिली पोटॅटो', description: 'Chilli potato', price: '180/-', image: '/media/images/dishes/chilly-potato.jpg' },
      { name: 'Cheez Stuffed Manchurian', marathi: 'चिज स्टफ मन्चुरियन', description: 'Cheese stuffed manchurian', price: '220/-', tags: ['Recommendation'], image: '/media/images/dishes/cheez-stuffed-manchurian.jpg' },
      { name: 'Honey Chilli Crispy Potato', marathi: 'हनी चिली क्रिस्पी पोटॅटो', description: 'Honey chilli crispy potato', price: '160/-', image: '/media/images/dishes/honey-chilli-crispy-potato.jpg' },
      { name: 'Kalpvruksha Special', marathi: 'कल्पवृक्ष स्पेशल', description: 'Kalpvruksha special Chinese starter', price: '300/-', tags: ['Recommendation'] },
    ],
  },
];

export interface Special {
  name: string;
  marathi: string;
  description: string;
  price: number | string;
  image?: string;
  alt: string;
}

export const todaysSpecial: Special = {
  name: 'Kalpvruksha Special',
  marathi: 'कल्पवृक्ष स्पेशल',
  description: 'Kalpvruksha house special main course.',
  price: '300/-',
  alt: 'Kalpvruksha special vegetarian dish',
};
