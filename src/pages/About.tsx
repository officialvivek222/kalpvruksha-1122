import { Link } from 'react-router-dom';
import { media } from '@/data/media';
import { site } from '@/data/site';
import SEO from '@/components/SEO';
import Reveal, { SplitHeading } from '@/components/Reveal';

const highlights = [
  {
    title: 'The comfort of home',
    text: 'Familiar flavours, generous plates and the simple pleasure of sharing a meal together.',
  },
  {
    title: 'Maharashtrian at heart',
    text: 'A menu inspired by much-loved local favourites, alongside Indian classics for every appetite.',
  },
  {
    title: 'A table for everyone',
    text: 'A welcoming place to pause, catch up and enjoy a satisfying vegetarian meal.',
  },
];

const promises = [
  { num: '01', title: '100% vegetarian', text: 'A menu centred on vegetarian Maharashtrian favourites and Indian classics.' },
  { num: '02', title: 'Freshly cooked', text: 'Meals prepared fresh each day and served ready to enjoy.' },
  { num: '03', title: 'Made for sharing', text: 'Comforting food and a warm welcome, whether you come alone or bring everyone along.' },
];

const moments = [
  { title: 'Fresh from the kitchen', text: 'Our kitchen team, ready for your order.', img: media.hotelKitchenTeam, srcSet: media.hotelKitchenTeamSrcSet, position: '55% center' },
  { title: 'A warm welcome', text: 'Flowers and good wishes at our opening.', img: media.hotelBouquet, srcSet: media.hotelBouquetSrcSet, position: '52% center' },
  { title: 'Lights in the garden', text: 'A bright corner outside, made for photos.', img: media.hotelGarden, srcSet: media.hotelGardenSrcSet, position: 'center 70%' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About — Kalpvruksha Pure Veg Hotel"
        description={`Named after the kalpavriksha, the tree that fulfils every wish. Pure vegetarian Maharashtrian and Indian food, cooked fresh daily${site.since > 0 ? ` since ${site.since}` : ''}.`}
      />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-ink">
        <img
          src={media.hotelDiningHall}
          srcSet={media.hotelDiningHallSrcSet}
          sizes="100vw"
          alt="Dining hall with hanging flowers at Kalpvruksha Pure Veg Hotel, Bhadgaon"
          className="h-full w-full object-cover object-[center_60%] opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="absolute inset-x-0 bottom-0 container-x pb-12">
          <h1 className="font-heading text-bone font-extrabold tracking-tight leading-[1.0] text-4xl sm:text-6xl lg:text-7xl max-w-3xl">
            Named after the tree that fulfils{' '}
            <em className="font-serif italic font-normal text-turmeric">every wish.</em>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Our story</p>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Good food has a way of bringing us together.
            </h2>
            <div className="mt-6 space-y-5 text-ink/70 leading-relaxed">
              <p>
                Some meals do more than fill a plate. They bring people closer, make an ordinary day
                feel special and remind us of the comfort of home. That feeling is at the heart of
                Kalpvruksha.
              </p>
              <p>
                Our menu brings together vegetarian Maharashtrian favourites and much-loved Indian
                classics. Come in for a hearty thali, a familiar favourite or simply a meal shared
                at your own pace.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src={media.hotelRibbon}
              srcSet={media.hotelRibbonSrcSet}
              sizes="(max-width: 1023px) 100vw, 50vw"
              alt="Ribbon cutting at the opening of Kalpvruksha Pure Veg Hotel"
              loading="lazy"
              className="w-full aspect-[3/2] object-cover rounded-card"
            />
          </Reveal>
        </div>
      </section>

      {/* What brings us together */}
      <section className="py-20 sm:py-28 bg-bonedeep/50 border-y border-ink/10">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">The feeling of Kalpvruksha</p>
            <SplitHeading text="Made for good" accent="moments" className="text-4xl sm:text-6xl" />
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="border-t-2 border-ink/15 pt-6">
                  <h3 className="font-heading text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-ink/60 text-sm leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-20 sm:py-28 bg-leaf text-bone">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-turmeric font-semibold mb-3">Our promise</p>
            <h2 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight max-w-2xl leading-[1.02]">
              Three things we will <em className="font-serif italic font-normal text-turmeric">never</em> change.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.1}>
                <div className="border-t border-bone/20 pt-6">
                  <p className="font-heading text-6xl font-extrabold tracking-tight text-bone/25">{p.num}</p>
                  <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-bone/60 text-sm leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Around the table */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Around the table</p>
            <SplitHeading text="A little taste of" accent="home" className="text-4xl sm:text-6xl" />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {moments.map((moment, i) => (
              <Reveal key={moment.title} delay={i * 0.1}>
                <article className="group">
                  <div className="overflow-hidden rounded-card">
                    <img
                      src={moment.img}
                      srcSet={moment.srcSet}
                      sizes="(max-width: 639px) 100vw, 400px"
                      style={{ objectPosition: moment.position }}
                      alt={moment.title}
                      loading="lazy"
                      className="w-full h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold tracking-tight">{moment.title}</h3>
                  <p className="text-sm text-ink/55">{moment.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 text-center">
            <Link to="/menu" className="btn-primary">
              Explore the menu
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
