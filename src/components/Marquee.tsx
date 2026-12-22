export default function Marquee() {
  const items = ['Pure Veg', 'Fresh Daily', 'Family Dining', 'Parcel Available', 'शुद्ध शाकाहारी'];
  const run = [...items, ...items, ...items];
  return (
    <section aria-hidden="true" className="overflow-hidden border-y border-ink/10 bg-bone py-8 sm:py-10 select-none">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {run.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-10">
                <span
                  className={`font-heading text-5xl sm:text-7xl font-extrabold tracking-tight uppercase ${
                    item === 'शुद्ध शाकाहारी'
                      ? 'font-marathi normal-case text-chilli'
                      : 'text-transparent'
                  }`}
                  style={item === 'शुद्ध शाकाहारी' ? undefined : { WebkitTextStroke: '2px #141414' }}
                >
                  {item}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-chilli shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
