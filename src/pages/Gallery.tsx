import { useCallback, useEffect, useMemo, useState } from 'react';
import { Instagram, X, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { gallery, instagramStrip, type GalleryCategory } from '@/data/gallery';
import { site } from '@/data/site';
import SEO from '@/components/SEO';
import Reveal, { SplitHeading } from '@/components/Reveal';

const filters: ('All' | GalleryCategory)[] = ['All', 'Hotel', 'Food', 'Dining Hall', 'Kitchen'];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: number) =>
      setLightbox((i) => (i === null ? null : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? items[lightbox] : null;

  return (
    <>
      <SEO
        title="Gallery — Kalpvruksha Pure Veg Hotel"
        description="Photos of our hotel, dining hall, kitchen and food in Bhadgaon. See Kalpvruksha before you visit."
      />

      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-chilli font-semibold mb-3">Gallery</p>
            <SplitHeading text="Inside" accent="Kalpvruksha" className="text-5xl sm:text-7xl" />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    setFilter(f);
                    setLightbox(null);
                  }}
                  className={`rounded-full px-5 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
                    filter === f
                      ? 'bg-ink text-bone'
                      : 'border border-ink/20 text-ink/70 hover:border-ink hover:text-ink'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <motion.div layout className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
            {items.map((item, i) => (
              <motion.button
                layout
                key={item.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                onClick={() => setLightbox(i)}
                aria-label={`Open ${item.alt}`}
                className="group relative mb-4 block w-full overflow-hidden rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-chilli"
              >
                {item.type === 'video' ? (
                  <>
                    <img
                      src={item.poster ?? item.src}
                      alt={item.alt}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        item.tall ? 'h-96' : 'h-56'
                      }`}
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/30">
                      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-bone/90 text-ink">
                        <Play className="w-5 h-5 fill-ink" />
                      </span>
                    </span>
                  </>
                ) : (
                  <img
                    src={item.src}
                    srcSet={item.srcSet}
                    sizes={item.sizes}
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      item.tall ? 'h-96' : 'h-56'
                    }`}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Instagram strip: shown only when a real page link is set in site.ts */}
      {site.social.instagram !== '#' && (
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              Follow the <em className="font-serif italic font-normal text-chilli">masala</em>
            </h2>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-ink/70 hover:text-chilli transition-colors"
            >
              <Instagram className="w-4 h-4" /> Follow us on Instagram
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {instagramStrip.map((p) => (
                <a
                  key={p.src}
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Instagram: ${p.alt}`}
                  className="group block overflow-hidden rounded-card"
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-5 right-5 p-2.5 rounded-full border border-bone/30 text-bone hover:bg-bone hover:text-ink transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous"
              className="absolute left-4 sm:left-8 p-3 rounded-full border border-bone/30 text-bone hover:bg-bone hover:text-ink transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              {current.type === 'video' ? (
                <video
                  src={current.src}
                  poster={current.poster}
                  className="w-full max-h-[80vh] object-contain rounded-card"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              ) : (
                <img
                  src={current.src}
                  width={current.width}
                  height={current.height}
                  alt={current.alt}
                  decoding="async"
                  className="w-full max-h-[80vh] object-contain rounded-card"
                />
              )}
              <p className="mt-4 text-center text-bone/60 text-sm">{current.alt}</p>
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next"
              className="absolute right-4 sm:right-8 p-3 rounded-full border border-bone/30 text-bone hover:bg-bone hover:text-ink transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
