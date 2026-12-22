import { useMemo, useState } from 'react';
import { Search, Printer, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { menu, todaysSpecial } from '@/data/menu';
import { site, waOrderLink } from '@/data/site';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import DishPhoto from '@/components/DishPhoto';
const formatPrice = (price: number | string) =>
  typeof price === 'number' ? `₹${price}` : price === 'As per order' ? price : `₹${price}`;

function DishCard({ dish }: { dish: (typeof menu)[number]['dishes'][number] }) {
  return (
    <article className="group overflow-hidden rounded-card border border-ink/10 bg-bone shadow-[0_8px_30px_rgba(20,20,20,0.06)]">
      <DishPhoto src={dish.image} alt={dish.name} className="no-print" />
      <div className="p-5">
        {dish.tags?.includes('Recommendation') && (
          <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-leaf px-2.5 py-1 text-xs font-bold text-bone">
            <Star className="h-3 w-3 fill-turmeric text-turmeric" /> Recommended
          </span>
        )}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-lg font-extrabold leading-tight text-ink">{dish.name}</h3>
            {dish.marathi && (
              <p className="mt-1 font-marathi text-sm text-leaf">{dish.marathi}</p>
            )}
          </div>
          <span className="shrink-0 rounded-full bg-turmeric/20 px-3 py-1.5 font-heading text-sm font-extrabold text-ink">
            {formatPrice(dish.price)}
          </span>
        </div>
        {dish.description && (
          <p className="mt-3 text-sm leading-relaxed text-ink/55">{dish.description}</p>
        )}
      </div>
    </article>
  );
}

export default function Menu() {
  const [activeCat, setActiveCat] = useState(-1);
  const [query, setQuery] = useState('');
  const searching = query.trim().length > 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return menu
      .map((c) => ({
        ...c,
        dishes: c.dishes.filter(
          (d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
        ),
      }))
      .filter((c) => c.dishes.length > 0);
  }, [query]);

  const categoriesToShow = activeCat === -1 ? menu : [menu[activeCat]];

  return (
    <>
      <SEO
        title="Menu — Kalpvruksha Pure Veg Hotel"
        description={`Paneer curries, tandoor, biryani, breads, soups and sweets — the full pure vegetarian menu at Kalpvruksha, ${site.address.city}. Dine in, parcel and party orders.`}
      />

      {/* Short hero */}
      <section className="relative h-[46vh] min-h-[320px] overflow-hidden bg-gradient-to-br from-leaf via-ink to-ink">
        <div className="absolute inset-x-0 bottom-0 container-x pb-10">
          <h1 className="font-heading text-bone font-extrabold tracking-tight leading-none text-5xl sm:text-7xl">
            Our Menu <em className="font-serif italic font-normal text-turmeric">आमचा मेनू</em>
          </h1>
        </div>
      </section>

      {/* Sticky category bar + search */}
      <div className="sticky top-[60px] z-30 bg-bone/90 backdrop-blur-md border-b border-ink/10">
        <div className="container-x py-3 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:flex-1">
            <button
              onClick={() => {
                setActiveCat(-1);
                setQuery('');
              }}
              aria-pressed={!searching && activeCat === -1}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
                !searching && activeCat === -1
                  ? 'bg-ink text-bone'
                  : 'border border-ink/20 text-ink/70 hover:border-ink hover:text-ink'
              }`}
            >
              All Menu
            </button>
            {menu.map((c, i) => (
              <button
                key={c.id}
                onClick={() => {
                  setActiveCat(i);
                  setQuery('');
                }}
                aria-pressed={!searching && i === activeCat}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
                  !searching && i === activeCat
                    ? 'bg-ink text-bone'
                    : 'border border-ink/20 text-ink/70 hover:border-ink hover:text-ink'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative shrink-0 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes…"
              aria-label="Search dishes"
              className="w-full rounded-card border border-ink/20 bg-transparent py-2.5 pl-10 pr-4 text-sm placeholder:text-ink/40 focus:outline-none focus:border-ink"
            />
          </div>
          <button
            onClick={() => window.print()}
            className="shrink-0 hidden md:inline-flex items-center gap-2 rounded-card border border-ink/20 px-4 py-2.5 text-sm font-semibold hover:bg-ink hover:text-bone transition-colors"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      <section className="py-14 sm:py-20">
        <div className="container-x">
          {!searching && activeCat === -1 && (
            <section className="mb-14" aria-labelledby="menu-directory-heading">
              <div className="mb-5">
                <h2 id="menu-directory-heading" className="font-heading text-2xl font-extrabold tracking-tight">
                  Explore all {menu.length} menu categories
                </h2>
                <p className="mt-2 text-sm text-ink/60">
                  {menu.reduce((total, category) => total + category.dishes.length, 0)} dishes available.
                  Choose a category to view its items, or scroll to browse the full menu.
                  Photos are for reference; the dish you are served may look different.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {menu.map((category, index) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCat(index)}
                    className="group relative flex min-h-24 items-end overflow-hidden rounded-card bg-ink p-4 text-left text-bone"
                  >
                    <img
                      src={category.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                    <span className="relative">
                      <span className="block font-heading font-bold">{category.label}</span>
                      <span className="mt-1 block text-xs text-bone/75">
                        {category.dishes.length} {category.dishes.length === 1 ? 'item' : 'items'}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Search results */}
          {searching ? (
            results && results.length > 0 ? (
              <div className="space-y-14">
                {results.map((c) => (
                  <div key={c.id}>
                    <h2 className="font-heading text-2xl font-extrabold tracking-tight mb-6">{c.label}</h2>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {c.dishes.map((d) => (
                        <DishCard key={d.name} dish={d} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-ink/60 text-lg text-center py-20">
                Nothing matches “{query}”. Try “paneer”, “naan” or “biryani”.
              </p>
            )
          ) : (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCat}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="space-y-12"
                >
                  {categoriesToShow.map((category) => (
                    <section key={category.id} aria-labelledby={`category-${category.id}`}>
                      <div className="mb-5 flex items-baseline justify-between gap-4">
                        <h2
                          id={`category-${category.id}`}
                          className="font-heading text-2xl font-extrabold tracking-tight"
                        >
                          {category.label}
                          {category.marathi && (
                            <span className="ml-2 font-marathi text-base font-normal text-leaf">
                              {category.marathi}
                            </span>
                          )}
                        </h2>
                        <span className="text-sm text-ink/50">{category.dishes.length} items</span>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {category.dishes.map((d) => (
                          <DishCard key={d.name} dish={d} />
                        ))}
                      </div>
                    </section>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Today's special card */}
              <Reveal className="mt-20">
                <div className="bg-leaf text-bone rounded-card overflow-hidden">
                  <div className="p-8 sm:p-12 flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-[0.25em] text-turmeric font-semibold">
                      Today's special
                    </p>
                    <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-tight">
                      {todaysSpecial.name}{' '}
                      <em className="font-serif italic font-normal font-marathi">{todaysSpecial.marathi}</em>
                    </h2>
                    <p className="mt-4 text-bone/70 leading-relaxed">{todaysSpecial.description}</p>
                    <p className="mt-6 font-heading text-3xl font-extrabold text-turmeric">
                      {formatPrice(todaysSpecial.price)}
                    </p>
                  </div>
                </div>
              </Reveal>
            </>
          )}
        </div>
      </section>

      {/* Bottom WhatsApp band */}
      <section className="bg-chilli text-bone py-16 no-print">
        <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Hungry? <em className="font-serif italic font-normal">Order now.</em>
          </h2>
          <a href={waOrderLink()} target="_blank" rel="noreferrer" className="btn-ghost-light shrink-0 !bg-bone !text-ink !border-bone hover:!bg-transparent hover:!text-bone">
            Order on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
