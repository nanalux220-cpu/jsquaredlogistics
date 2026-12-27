import { delay } from '@/lib/delay';
import { services } from '@/data/site';
import { ServiceGlyph } from '@/components/icons';

export default function Services() {
  return (
    <section id="services" className="relative isolate pb-20 md:pb-28">
      {/* Dark photo band on the left, cards overlapping on the right */}
      <div className="absolute inset-y-0 left-0 -z-10 w-full overflow-hidden bg-ink lg:bottom-28 lg:w-[80%]" aria-hidden="true">
        <img src="/media/services/digital.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40"></div>
      </div>

      <div className="container-site grid gap-10 pt-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:pt-14">
        <div className="text-white lg:self-center" data-reveal>
          <p className="eyebrow !text-white">Our services</p>
          <h2 className="h-section mt-5 !text-white">Design for every touchpoint</h2>
          <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.6] text-white/80">
            Pick a single service or let us pull them together into one brand system that works on every screen, page and shelf.
          </p>
          <a href="#contact" className="btn-gold mt-9">Get a quote</a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.title} className="bg-white p-7 shadow-card sm:p-8" data-reveal style={delay((i % 2) * 80)}>
              <ServiceGlyph name={s.icon} className="h-10 w-10 text-gold" strokeWidth={1.6} />
              <h3 className="h-card mt-4">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted">{s.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="bg-paper-deep px-2.5 py-1 font-display text-[12px] font-medium text-ink-body">{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
