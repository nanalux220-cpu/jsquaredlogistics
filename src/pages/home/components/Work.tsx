import { delay } from '@/lib/delay';
import { work } from '@/data/site';

export default function Work() {
  return (
    <section id="work" className="py-20 md:py-28">
      <div className="container-site">
        <div className="grid gap-8 md:grid-cols-[1fr_1.15fr] md:items-end md:gap-16">
          <div data-reveal>
            <p className="eyebrow">What we design</p>
            <h2 className="h-section mt-5">Work made to be noticed</h2>
          </div>
          <div data-reveal style={delay(80)}>
            <span className="rule" aria-hidden="true"></span>
            <p className="lead mt-5">
              A taste of the brand, print, digital and packaging pieces we create. Tell us what you need and we'll show you how it could look for your business.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((w, i) => (
            <li key={w.title} className="group relative aspect-[4/5] overflow-hidden bg-ink" data-reveal style={delay((i % 3) * 80)}>
              <img
                src={w.img}
                alt={w.alt}
                loading="lazy"
                decoding="async"
                width={800}
                height={1067}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" aria-hidden="true"></div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
                <p className="font-display text-[12px] font-medium uppercase tracking-[0.14em] text-gold">{w.tag}</p>
                <h3 className="mt-2 font-display text-[24px] font-medium leading-tight !text-white">{w.title}</h3>
                <a href="#contact" className="mt-5 inline-flex border border-white/90 px-5 py-2.5 font-display text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-ink">
                  Enquire<span className="sr-only"> about {w.tag}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
