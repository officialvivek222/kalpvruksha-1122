import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface Props {
  video: string;
  poster: string;
  caption: string;
  tall?: boolean;
}

export default function ParallaxVideo({ video, poster, caption, tall }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className={`relative overflow-hidden ${tall ? 'h-[70vh]' : 'h-[60vh]'} min-h-[420px]`}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y }} data-testid="parallax-inner">
        <video
          className="h-full w-full object-cover"
          style={{ transform: 'scale(1.25)' }}
          src={video}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label={caption}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 container-x pb-10 sm:pb-14">
        <p className="max-w-2xl font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-bone leading-tight">
          {caption}
        </p>
      </div>
    </section>
  );
}
