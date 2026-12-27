import { delay } from '@/lib/delay';
import { stats } from '@/data/site';

export default function Stats() {
  return (
    <section aria-labelledby="stats-title" className="relative">
      <div className="bg-slate-band pb-40 pt-20 text-center text-white md:pb-44 md:pt-28">
        <div className="container-site" data-reveal>
          <p className="font-display text-[13px] font-medium uppercase tracking-[0.14em] text-gold-light sm:text-[15px]">Why J Squared</p>
          <h2 id="stats-title" className="h-section mx-auto mt-5 max-w-[22ch] !text-white">Make your business stand out from the others</h2>
          <p className="mx-auto mt-6 max-w-[62ch] text-[16px] leading-[1.6] text-white/90">
            We are a Leeds-based creative studio specialising in graphic design for everyday life and business, with clear steps, quick replies and files that are ready to use.
          </p>
        </div>
      </div>
      <div className="container-site -mt-28 md:-mt-24">
        <dl className="grid grid-cols-2 bg-white py-6 shadow-card md:grid-cols-4 md:py-8">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse items-center justify-end px-4 py-5 text-center md:py-2 ${i % 2 ? 'border-l border-dashed border-ink/25' : ''} ${i > 1 ? 'border-t border-dashed border-ink/25 md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
              data-reveal
              style={delay(i * 80)}
            >
              <dt className="mt-2 font-display text-[12px] font-medium uppercase tracking-[0.08em] text-ink sm:text-[14px]">{s.label}</dt>
              <dd className="font-display text-[clamp(38px,4.6vw,54px)] font-semibold leading-none tracking-[-0.03em] text-gold-dark">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
