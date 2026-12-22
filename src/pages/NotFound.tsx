import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '@/components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found — Kalpvruksha Pure Veg Hotel" description="This page does not exist." />
      <section className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 bg-bone">
        <div className="container-x text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-marathi text-leaf text-xl"
          >
            शुद्ध शाकाहारी
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-heading font-extrabold tracking-tight leading-none text-6xl sm:text-8xl"
          >
            Page not <em className="font-serif italic font-normal text-chilli">found.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-ink/60 max-w-md mx-auto"
          >
            Looks like this plate came back from the kitchen. The menu, however, is very much alive.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10"
          >
            <Link to="/menu" className="btn-primary">
              Back to the menu
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
