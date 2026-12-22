import { Link } from 'react-router-dom';
import { Phone, Menu as MenuIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { site, telLink, waOrderLink } from '@/data/site';
import { media } from '@/data/media';

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const solid = pathname !== '/' || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid
            ? 'bg-bone/85 backdrop-blur-md border-b border-ink/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3"
            aria-label="Kalpvruksha home"
          >
            <img
              src={media.logo}
              alt="Kalpvruksha 100% Veg"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover border-2 border-turmeric/70 bg-bone"
            />
            <span className={`hidden sm:block font-heading text-xl font-extrabold leading-none ${
              solid ? 'text-ink' : 'text-bone'
            }`}>
              Kalpvruksha
              <span
                className={`mt-1 block font-marathi text-base font-normal leading-normal ${
                  solid ? 'text-leaf' : 'text-turmeric'
                }`}
              >
                कल्पवृक्ष
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:opacity-100 ${
                  solid ? 'text-ink/70 hover:text-ink' : 'text-bone/80 hover:text-bone'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={waOrderLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-primary hidden sm:inline-flex !px-5 !py-2.5"
            >
              Order on WhatsApp
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-2 rounded-full transition-colors ${
                solid ? 'text-ink hover:bg-ink/5' : 'text-bone hover:bg-bone/10'
              }`}
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-bone flex flex-col lg:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-x flex items-center justify-between py-5 border-b border-ink/10">
              <span className="flex items-center gap-2">
                <img src={media.logo} alt="" className="h-12 w-12 rounded-full object-cover" />
                <span className="font-heading text-2xl font-extrabold">
                  Kalpvruksha <span className="block font-marathi text-sm font-normal text-leaf">कल्पवृक्ष</span>
                </span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full hover:bg-ink/5"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="container-x flex flex-col gap-2 pt-8">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-heading text-4xl font-extrabold tracking-tight hover:text-chilli transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto container-x pb-10 flex flex-col gap-3">
              <a href={waOrderLink()} target="_blank" rel="noreferrer" className="btn-primary w-full">
                Order on WhatsApp
              </a>
              <a href={telLink} className="btn-ghost w-full">
                <Phone className="w-4 h-4" /> {site.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
