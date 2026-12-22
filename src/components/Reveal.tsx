import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export default function Reveal({ children, delay = 0, className, y = 28 }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface SplitProps {
  text: string;
  accent?: string;
  className?: string;
  accentClassName?: string;
  as?: 'h1' | 'h2' | 'h3';
  light?: boolean;
}

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const lineVariants = {
  hidden: { y: '130%' },
  show: {
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
};

export function SplitHeading({
  text,
  accent,
  className = '',
  accentClassName = '',
  as: Tag = 'h2',
  light = false,
}: SplitProps) {
  const reduce = useReducedMotion();
  const MotionTag = motionTags[Tag];

  return (
    <MotionTag
      className={`font-heading font-extrabold tracking-tight leading-[1.02] ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={reduce ? undefined : containerVariants}
    >
      <span className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
        <motion.span
          className={`block ${light ? 'text-bone' : 'text-ink'}`}
          variants={reduce ? undefined : lineVariants}
        >
          {text}
        </motion.span>
      </span>
      {accent && (
        <span className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
          <motion.span
            className={`block ${light ? 'text-bone' : 'text-ink'}`}
            variants={reduce ? undefined : lineVariants}
          >
            <em className={`font-serif italic font-normal ${accentClassName}`}>{accent}</em>
          </motion.span>
        </span>
      )}
    </MotionTag>
  );
}
