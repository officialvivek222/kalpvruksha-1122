import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Clock, MapPin, Phone, Star } from 'lucide-react';
import { site, telLink, waOrderLink } from '@/data/site';
import { media } from '@/data/media';
import { menu, todaysSpecial } from '@/data/menu';
import SEO from '@/components/SEO';
import Reveal, { SplitHeading } from '@/components/Reveal';
import Marquee from '@/components/Marquee';
import DishPhoto from '@/components/DishPhoto';
import ParallaxVideo from '@/components/ParallaxVideo';
import VegSymbol from '@/components/VegSymbol';
import { useState } from 'react';

const signature = [
  { name: 'Veg. Dum Biryani', line: 'Vegetable dum biryani', price: 220, image: '/media/images/dishes/veg-dum-biryani.jpg' },
  { name: 'Paneer Butter Masala', line: 'Paneer in a buttery masala gravy', price: 220, image: '/media/images/dishes/paneer-butter-masala.jpg' },
  { name: 'Tandoory Paneer Tikka', line: 'Paneer tikka from the tandoor', price: 250, image: '/media/images/dishes/tandoory-paneer-tikka.jpg' },
  { name: 'Kaju Masala', line: 'Cashew masala', price: 230, image: '/media/images/dishes/kaju-masala.jpg' },
  { name: 'Hara Bhara Kabab', line: 'Green vegetable kababs', price: 170, image: '/media/images/dishes/hara-bhara-kabab.jpg' },
  { name: 'Gulab Jamun', line: 'Two pieces, in sugar syrup', price: 65, image: '/media/images/dishes/gulab-jamun-2-pcs.jpg' },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [activeCat, setActiveCat] = useState(0);
  const cat = menu[activeCat];

  return (
    <>
      <SEO
        title="Kalpvruksha Pure Veg Hotel — Ghar jaisa swaad, har thali mein"
        description={`100% pure vegetarian Maharashtrian and Indian food in ${site.address.city}. Paneer, tandoor, biryani and more, cooked fresh daily${site.since > 0 ? ` since ${site.since}` : ''}. Dine in, parcel and party orders.`}
      />

      {/* 1. Hero */}
      <section ref={heroRef} className="relative flex min-h-[max(100svh,600px)] items-end overflow-hidden bg-ink lg:items-center">
        <motion.div
          className="absolute inset-x-0 top-0 h-[78%] landscape:h-full lg:h-full"
          style={reduce ? undefined : { y: heroY }}
        >
          <picture>
            <source media="(min-width: 1024px), (orientation: landscape)" srcSet={media.heroDesktop} />
            <img
              src={media.heroMobile}
              alt="Kalpvruksha Veg Hotel in Bhadgaon, lit up at night with its sign and marigold garlands"
              className="h-full w-full object-cover object-center landscape:object-[35%_center] lg:object-[35%_center]"
            />
          </picture>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink from-25% via-ink/70 via-50% to-transparent to-75% lg:from-ink/70 lg:from-0% lg:via-ink/10 lg:via-30% lg:to-transparent" />
        <motion.div
          className="relative w-full"
          style={reduce ? undefined : { opacity: heroFade }}
        >
          <div className="container-x pt-32 pb-36 lg:pb-24">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-leaf/90 backdrop-blur px-4 py-2 text-xs font-semibold tracking-widest uppercase text-bone">
                <span className="inline-flex items-center justify-center rounded-[3px] bg-bone p-[1.5px]">
                  <VegSymbol className="w-3.5 h-3.5" />
                </span>{' '}
                100% Pure Veg
              </span>
            </motion.div>
            <motion.h1
              className="mt-5 font-heading text-bone font-extrabold tracking-tight leading-[0.98] text-5xl sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-[4rem]"
              initial={reduce ? false : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              Ghar jaisa swaad,{' '}
              <em className="block font-serif italic font-normal text-turmeric">har thali mein.</em>
            </motion.h1>
            <motion.p
              className="mt-5 text-bone/70 text-sm sm:text-base max-w-md"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4" /> {site.timings.short}
              </span>
              <span className="mx-2">·</span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {site.address.city}
              </span>
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to="/menu" className="btn-primary">
                See Menu
              </Link>
              <a href={telLink} className="btn-ghost-light">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 text-bone/50"
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* 2. Marquee */}
      <Marquee />

      {/* 3. Signature dishes — drag row */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Signature dishes</p>
            <SplitHeading
              text="Plates people come back"
              accent="for, again and again"
              className="text-4xl sm:text-6xl max-w-3xl"
            />
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="mt-12 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 lg:px-14 pb-4 cursor-grab active:cursor-grabbing">
            {signature.map((d) => (
              <article
                key={d.name}
                className="group flex shrink-0 w-[72vw] sm:w-[320px] snap-start flex-col overflow-hidden rounded-card border border-ink/10 bg-bone"
              >
                <DishPhoto src={d.image} alt={d.name} />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-xl font-bold tracking-tight">{d.name}</h3>
                    <span className="shrink-0 rounded-card bg-turmeric/20 px-3 py-1.5 font-heading text-sm font-bold">
                      ₹{d.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ink/60">{d.line}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. Menu preview */}
      <section className="py-20 sm:py-28 bg-bonedeep/50 border-y border-ink/10">
        <div className="container-x">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Menu preview</p>
              <SplitHeading text="Straight from the" accent="kitchen" className="text-4xl sm:text-6xl" />
            </div>
            <Link to="/menu" className="btn-ghost shrink-0">
              View full menu
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-5 px-5 sm:mx-0 sm:px-0">
              {menu.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(i)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 ${
                    i === activeCat
                      ? 'bg-ink text-bone'
                      : 'border border-ink/20 text-ink/70 hover:border-ink hover:text-ink'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cat.dishes.slice(0, 4).map((d) => (
                <Link
                  key={d.name}
                  to="/menu"
                  className="group flex flex-col overflow-hidden rounded-card border border-ink/10 bg-bone"
                >
                  <DishPhoto src={d.image} alt={d.name} />
                  <div className="flex flex-1 flex-col p-4">
                  {d.tags?.includes('Recommendation') && (
                    <span className="mb-3 self-start rounded-full bg-leaf px-2.5 py-1 text-xs font-bold text-bone">
                      Recommended
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-base font-bold leading-tight">{d.name}</h3>
                      {d.marathi && (
                        <p className="mt-1 font-marathi text-xs text-leaf">{d.marathi}</p>
                      )}
                      <p className="mt-2 text-sm text-ink/55">{d.description}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-turmeric/20 px-2.5 py-1 font-heading text-xs font-bold">
                      {typeof d.price === 'number' ? `₹${d.price}` : d.price === 'As per order' ? d.price : `₹${d.price}`}
                    </span>
                  </div>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Kitchen video */}
      <ParallaxVideo
        video={media.kitchenVideo}
        poster={media.kitchenPoster}
        caption="Everything cooked fresh, on flame, in front of you."
        tall
      />

      {/* 6. Story teaser */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Our story</p>
            {site.since > 0 && (
              <div className="font-heading font-extrabold tracking-tight leading-[0.9] text-[26vw] sm:text-[11rem] lg:text-[13rem] text-ink">
                <span className="text-chilli">Since</span> {site.since}
              </div>
            )}
            <p className="mt-6 text-ink/70 leading-relaxed max-w-lg">{site.story}</p>
            <Link to="/about" className="btn-ghost mt-8">
              Read our story
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src={media.prayer}
              alt="Hands folded in gratitude before a meal"
              loading="lazy"
              decoding="async"
              className="w-full h-[420px] lg:h-[560px] object-cover rounded-card"
            />
          </Reveal>
        </div>
      </section>

      {/* 8. Visit strip */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <div className="bg-ink text-bone rounded-card overflow-hidden grid lg:grid-cols-[1fr_1.2fr]">
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <p className="text-xs uppercase tracking-[0.25em] text-turmeric font-semibold mb-4">Visit us</p>
                <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Come hungry. <em className="font-serif italic font-normal text-turmeric">Leave happy.</em>
                </h2>
                <p className="mt-5 text-bone/60 text-sm leading-relaxed">
                  {site.address.line1}, {site.address.city}
                  <br />
                  {site.timings.weekdays}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={telLink} className="btn-primary">
                    <Phone className="w-4 h-4" /> Call
                  </a>
                  <a href={waOrderLink()} target="_blank" rel="noreferrer" className="btn-ghost-light">
                    WhatsApp
                  </a>
                  <a
                    href={site.address.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost-light"
                  >
                    <MapPin className="w-4 h-4" /> Directions
                  </a>
                </div>
              </div>
              <div className="relative min-h-[280px]">
                <img
                  src={media.hotelSeating}
                  srcSet={media.hotelSeatingSrcSet}
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  width={1600}
                  height={1067}
                  alt="Dining area with tables and chairs at Kalpvruksha Pure Veg Hotel, Bhadgaon"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[center_80%]"
                />
                {site.rating.count > 0 && (
                  <div className="absolute top-5 right-5 rounded-card bg-bone px-4 py-2 flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-turmeric text-turmeric" />
                    <span className="font-heading font-bold text-sm text-ink">{site.rating.score}</span>
                    <span className="text-xs text-ink/50">on Google</span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Today's special strip */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <Reveal>
            <Link
              to="/menu"
              className="group flex flex-col sm:flex-row items-center gap-6 border border-ink/15 rounded-card p-5 sm:p-6 hover:border-ink/40 transition-colors"
            >
              <div className="flex-1 text-center sm:text-left">
                <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold">Today's special</p>
                <h3 className="font-heading text-2xl font-extrabold tracking-tight mt-1">
                  {todaysSpecial.name}{' '}
                  <span className="font-marathi font-normal text-leaf text-lg">{todaysSpecial.marathi}</span>
                </h3>
              </div>
              <span className="font-heading text-2xl font-extrabold text-chilli shrink-0">
                ₹{todaysSpecial.price}
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
