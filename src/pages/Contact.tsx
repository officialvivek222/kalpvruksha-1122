import { MapPin, Phone, Clock, Navigation, Mail } from 'lucide-react';
import { media } from '@/data/media';
import { site, telLink, waOrderLink } from '@/data/site';
import SEO from '@/components/SEO';
import Reveal, { SplitHeading } from '@/components/Reveal';

const cards: Array<{
  title: string;
  text: string;
  img: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  objectPosition?: string;
}> = [
  {
    title: 'Dine in',
    text: 'Take a table, order a thali, and let the rotis keep coming.',
    img: media.hotelDineIn,
    srcSet: media.hotelDineInSrcSet,
    sizes: '(max-width: 639px) 100vw, 480px',
    width: 1200,
    height: 900,
    objectPosition: 'center center',
    alt: 'Comfortable dine-in seating at Kalpvruksha Pure Veg Hotel',
  },
  {
    title: 'Parcel',
    text: 'Packed hot and tight so it reaches home the way it left here.',
    img: '/media/images/dishes/parcel.jpg',
    alt: 'Noodles and manchurian packed in parcel boxes',
  },
  {
    title: 'Party & bulk orders',
    text: 'Thalis for functions, poojas and office lunches — call a day ahead.',
    img: media.hotelGuests,
    srcSet: media.hotelGuestsSrcSet,
    sizes: '(max-width: 639px) 100vw, 480px',
    width: 1600,
    height: 1067,
    objectPosition: 'center 45%',
    alt: 'Guests at the opening of Kalpvruksha Pure Veg Hotel',
  },
];

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact & Directions — Kalpvruksha Pure Veg Hotel"
        description={`Find us at ${site.address.line1}, ${site.address.city}. Call, WhatsApp or get directions. Open daily 8 AM – 10:30 PM for dine in, parcel and party orders.`}
      />

      <section className="pt-32 pb-16 sm:pt-40">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          {/* Left */}
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Contact</p>
            <SplitHeading text="Come hungry." accent="We'll do the rest." className="text-4xl sm:text-6xl" />

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 mt-1 shrink-0 text-chilli" />
                <div>
                  <p className="font-semibold">{site.address.line1}</p>
                  <p className="text-ink/60 text-sm">
                    {site.address.city}, {site.address.state} {site.address.pin}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <Phone className="w-5 h-5 shrink-0 text-chilli" />
                <a href={telLink} className="font-semibold hover:text-chilli transition-colors">
                  {site.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-4 items-center">
                <Mail className="w-5 h-5 shrink-0 text-chilli" />
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold hover:text-chilli transition-colors"
                >
                  {site.email}
                </a>
              </div>
            </div>

            {/* Timings table */}
            <div className="mt-10">
              <p className="flex items-center gap-2 text-sm font-semibold mb-3">
                <Clock className="w-4 h-4 text-chilli" /> Timings
              </p>
              <table className="w-full max-w-md text-sm">
                <tbody>
                  {site.timings.table.map((row) => (
                    <tr key={row.days} className="border-b border-ink/10">
                      <td className="py-3 pr-4 text-ink/60">{row.days}</td>
                      <td className="py-3 text-right font-medium">{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={telLink} className="btn-primary">
                <Phone className="w-4 h-4" /> Call now
              </a>
              <a href={waOrderLink()} target="_blank" rel="noreferrer" className="btn-ghost">
                WhatsApp us
              </a>
              <a href={site.address.mapsLink} target="_blank" rel="noreferrer" className="btn-ghost">
                <Navigation className="w-4 h-4" /> Directions
              </a>
            </div>
          </Reveal>

          {/* Right: map */}
          <Reveal delay={0.15}>
            <figure className="mb-5 flex items-center gap-4 overflow-hidden rounded-card bg-ink text-bone">
              <img
                src={media.hotelRoadSign}
                srcSet={media.hotelRoadSignSrcSet}
                sizes="260px"
                alt="Lit Kalpvruksha Veg Hotel sign board on the road"
                loading="lazy"
                className="h-36 w-1/2 max-w-[260px] shrink-0 object-cover object-[center_40%]"
              />
              <figcaption className="py-4 pr-4 text-sm leading-relaxed text-bone/80">
                Look for this sign on Chalisgaon Road.
              </figcaption>
            </figure>
            <div className="h-[420px] lg:h-[calc(100%-164px)] min-h-[420px] rounded-card overflow-hidden border border-ink/10">
              <iframe
                title={`Map to ${site.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  site.address.mapQuery
                )}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three photo cards */}
      <section className="pb-24 sm:pb-32">
        <div className="container-x grid gap-6 sm:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article className="group relative overflow-hidden rounded-card bg-ink">
                <img
                  src={c.img}
                  srcSet={c.srcSet}
                  sizes={c.sizes}
                  width={c.width}
                  height={c.height}
                  alt={c.alt}
                  loading="lazy"
                  decoding="async"
                  style={c.objectPosition ? { objectPosition: c.objectPosition } : undefined}
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-heading text-2xl font-extrabold tracking-tight text-bone">{c.title}</h3>
                  <p className="mt-1 text-bone/65 text-sm leading-relaxed">{c.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
