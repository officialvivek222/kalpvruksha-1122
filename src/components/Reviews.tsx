import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { reviews } from '@/data/reviews';
import { site } from '@/data/site';
import Reveal from '@/components/Reveal';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 5200);
    return () => clearInterval(t);
  }, [paused]);

  const r = reviews[index];
  const go = (dir: number) => setIndex((i) => (i + dir + reviews.length) % reviews.length);

  return (
    <section className="py-20 sm:py-28 bg-leaf text-bone">
      <div className="container-x">
        <Reveal className="flex flex-col items-center text-center gap-3">
          <p className="text-xs uppercase tracking-[0.2em] text-bone/60">
            Illustrative testimonial copy · replace with real guest reviews
          </p>
          {site.rating.count > 0 && (
            <div className="flex items-center gap-2 rounded-full border border-bone/25 px-4 py-1.5 text-sm">
              <Star className="w-4 h-4 fill-turmeric text-turmeric" />
              <span className="font-semibold">{site.rating.score}</span>
              <span className="text-bone/60">
                · {site.rating.count.toLocaleString('en-IN')}+ {site.rating.source}
              </span>
            </div>
          )}
          <h2 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight">
            What our <em className="font-serif italic font-normal text-turmeric">guests</em> say
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="relative mt-12 max-w-3xl mx-auto min-h-[240px] sm:min-h-[210px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-turmeric text-turmeric" />
                  ))}
                </div>
                <blockquote className="font-heading text-xl sm:text-3xl font-semibold leading-snug tracking-tight">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 text-bone/60 text-sm">
                  <span className="font-semibold text-bone">{r.author}</span>
                  {r.when ? ` · ${r.when}` : ''}
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="hidden lg:flex absolute -left-24 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full border border-bone/25 hover:bg-bone hover:text-ink transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next review"
              className="hidden lg:flex absolute -right-24 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full border border-bone/25 hover:bg-bone hover:text-ink transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-turmeric' : 'w-2.5 bg-bone/30 hover:bg-bone/50'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
