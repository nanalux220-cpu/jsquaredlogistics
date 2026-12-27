import { Clock, FileCheck2, Globe2, MapPin } from 'lucide-react';
import { delay } from '@/lib/delay';
import { reasons } from '@/data/site';

const icons = { pin: MapPin, globe: Globe2, clock: Clock, file: FileCheck2 };

export default function Why() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div className="grid grid-cols-2 gap-4 sm:gap-5" data-reveal>
          <img
            src="/media/services/uiux.webp"
            alt="Mobile app flow and dashboard screens"
            loading="lazy"
            decoding="async"
            width={800}
            height={1067}
            className="row-span-2 mt-7 h-full max-h-[460px] w-full object-cover"
          />
          <img
            src="/media/services/digital.webp"
            alt="Social media campaign and website screens"
            loading="lazy"
            decoding="async"
            width={800}
            height={1067}
            className="aspect-[3/2] w-full object-cover"
          />
          <blockquote className="border border-ink/25 p-3 sm:p-5">
            <div className="flex h-full flex-col justify-center bg-paper-deep px-4 py-6 text-center sm:px-6">
              <p className="text-[16px] leading-[1.5] text-ink sm:text-[19px]">“Good design should inspire, communicate and drive results.”</p>
              <footer className="mt-4 font-display text-[12px] font-medium uppercase tracking-[0.08em] text-ink-body sm:text-[14px]">J Squared studio</footer>
            </div>
          </blockquote>
        </div>

        <div data-reveal style={delay(100)}>
          <p className="eyebrow">Why choose us</p>
          <h2 className="h-section mt-5 max-w-[18ch]">A studio that makes your brand a statement</h2>
          <p className="lead mt-6 max-w-[56ch]">
            We meet local clients in person and work online with clients worldwide, so collaboration stays easy wherever you are.
          </p>
          <ul className="mt-10 grid sm:grid-cols-2">
            {reasons.map((r, i) => {
              const Icon = icons[r.icon];
              return (
                <li
                  key={r.title}
                  className={`flex gap-3 py-6 sm:px-6 ${i % 2 ? 'sm:border-l sm:border-dashed sm:border-ink/25' : 'sm:pl-0'} ${i < 2 ? 'border-b border-dashed border-ink/25' : ''} ${i === 2 ? 'border-b border-dashed border-ink/25 sm:border-b-0' : ''}`}
                >
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-gold" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[19px] font-medium text-ink">{r.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-ink-muted">{r.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
