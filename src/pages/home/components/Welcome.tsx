import { delay } from '@/lib/delay';
import { about, services } from '@/data/site';

export default function Welcome() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-site grid gap-10 md:grid-cols-2 lg:grid-cols-[0.9fr_1fr_1fr] lg:gap-14">
        <div data-reveal>
          <span className="rule" aria-hidden="true"></span>
          <h2 className="h-section mt-6">{about.eyebrow}</h2>
          <p className="mt-6 text-[20px] leading-[1.5] text-ink-body">{about.subtitle}</p>
        </div>

        <div data-reveal style={delay(80)}>
          <h3 className="sr-only">{about.title}</h3>
          {about.body.map((p) => (
            <p key={p} className="mb-4 text-[16px] leading-[1.6] text-ink-body">{p}</p>
          ))}
          <p className="text-[16px] leading-[1.6] text-ink-body">{about.operatingArea}</p>
          <p className="mt-8 font-display text-[15px] font-medium uppercase tracking-[0.08em] text-ink">The J Squared studio, Leeds</p>
        </div>

        <figure className="md:col-span-2 lg:col-span-1" data-reveal style={delay(160)}>
          <img
            src={services[1].img}
            alt={services[1].alt}
            loading="lazy"
            decoding="async"
            width={800}
            height={1057}
            className="aspect-[4/3] w-full object-cover lg:aspect-[1/1]"
          />
        </figure>
      </div>
    </section>
  );
}
