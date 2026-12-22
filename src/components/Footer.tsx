import { Link } from 'react-router-dom';
import { Instagram, Phone, MapPin, Clock, Mail } from 'lucide-react';
import { site, telLink } from '@/data/site';
import { media } from '@/data/media';

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="container-x pt-16 pb-8">
        <div className="select-none" aria-hidden="true">
          <div className="footer-name font-marathi text-[min(22vw,26rem)] leading-[1.3] text-center whitespace-nowrap">
            कल्पवृक्ष
          </div>
        </div>

        <div className="mt-4 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={media.logo}
                alt=""
                className="h-12 w-12 rounded-full object-cover border border-turmeric/70 bg-bone"
              />
              <p className="font-heading text-2xl font-extrabold tracking-tight">
                Kalpvruksha <span className="font-marathi font-normal text-turmeric">कल्पवृक्ष</span>
              </p>
            </div>
            <p className="mt-3 text-bone/60 text-sm leading-relaxed max-w-sm">
              100% pure vegetarian. Cooked fresh every day{site.since > 0 ? ` since ${site.since}` : ''}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {site.social.instagram !== '#' && (
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-bone/20 hover:border-bone hover:bg-bone hover:text-ink transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              )}
              {site.social.google !== '#' && (
              <a
                href={site.social.google}
                target="_blank"
                rel="noreferrer"
                aria-label="Google reviews"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-bone/20 hover:border-bone hover:bg-bone hover:text-ink transition-colors font-heading text-xs font-bold"
              >
                G
              </a>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-bone/40 mb-4">Pages</p>
            <ul className="space-y-2.5 text-sm">
              {[
                ['/', 'Home'],
                ['/menu', 'Menu'],
                ['/gallery', 'Gallery'],
                ['/about', 'About'],
                ['/contact', 'Contact'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-bone/70 hover:text-bone transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-bone/40 mb-4">Visit us</p>
            <ul className="space-y-3.5 text-sm text-bone/70">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-turmeric" />
                <span>
                  {site.address.line1}, {site.address.city}, {site.address.state} {site.address.pin}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-turmeric" />
                <span>{site.timings.weekdays}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-turmeric" />
                <a href={telLink} className="hover:text-bone transition-colors">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-turmeric" />
                <a href={`mailto:${site.email}`} className="hover:text-bone transition-colors">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-bone/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bone/40">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="/photo-credits.html" className="hover:text-bone transition-colors">
            Photo credits
          </a>
          <p className="font-marathi text-sm text-bone/50">
            शुद्ध शाकाहारी{site.since > 0 ? ` · Since ${site.since}` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
