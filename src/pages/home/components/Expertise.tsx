import { ArrowUpRight, Check } from 'lucide-react';
import { delay } from '@/lib/delay';
import { processSteps } from '@/data/site';

export default function Expertise() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">Design expertise</p>
          <h2 className="h-section mt-5 max-w-[18ch]">Attention to detail at every stage of the job</h2>
          <p className="lead mt-6 max-w-[52ch]">
            Known for creativity and attention to detail, we plan each project properly so you always know what you're getting and when.
            Every project includes:
          </p>

          <ul className="mt-9 space-y-6">
            {processSteps.map((s, i) => (
              <li key={s.n} data-reveal style={delay(i * 80)}>
                <div className="flex items-end justify-between gap-4">
                  <span className="font-display text-[14px] font-medium uppercase tracking-[0.08em] text-ink sm:text-[15px]">{s.result}</span>
                  <Check className="mb-0.5 h-4 w-4 shrink-0 text-gold-dark" strokeWidth={2.5} aria-hidden="true" />
                </div>
                <div className="mt-2.5 h-[3px] bg-slate/70" aria-hidden="true">
                  <span className="block h-full w-1/3 bg-gold"></span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-10 pr-6 pt-6 sm:pr-8" data-reveal style={delay(120)}>
          <div className="absolute bottom-0 right-0 top-0 w-[65%] bg-slate-soft" aria-hidden="true"></div>
          <figure className="relative shadow-card">
            <img
              src="/media/services/infographics.webp"
              alt="Infographic poster with charts and icons designed by the studio"
              loading="lazy"
              decoding="async"
              width={800}
              height={1067}
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <a href="#work" aria-label="See what we design" className="absolute left-0 top-0 flex h-16 w-16 items-center justify-center bg-gold text-ink transition-colors hover:bg-ink hover:text-gold sm:h-20 sm:w-20">
              <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
            </a>
          </figure>
        </div>
      </div>
    </section>
  );
}
