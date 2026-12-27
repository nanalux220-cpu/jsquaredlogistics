import { Mail, MapPin, Phone } from 'lucide-react';
import { delay } from '@/lib/delay';
import { contact, hero, site } from '@/data/site';

export default function Hero() {
  const quick = [
    { icon: Phone, label: `Call ${contact.phone}`, href: `tel:${contact.phoneHref}` },
    { icon: Mail, label: `Email ${contact.email}`, href: `mailto:${contact.email}` },
    { icon: MapPin, label: 'Find the studio on Google Maps', href: contact.mapLink, external: true },
  ];

  return (
    <section id="top" className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-ink pt-[72px] text-white lg:min-h-[100svh] lg:max-h-[960px] lg:pt-[80px]">
      {/* Studio work on the right, blended into charcoal on the left */}
      <div className="absolute inset-0 -z-20 lg:left-[44%]">
        <img
          src={site.heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[60%_center]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-[linear-gradient(90deg,#1e1c1f_44%,rgba(30,28,31,0.55)_62%,rgba(30,28,31,0.15)_100%)]" aria-hidden="true"></div>

      {/* Interrial-style translucent column behind the logo */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block" aria-hidden="true">
        <div className="container-site h-full">
          <div className="-ml-5 h-full w-[220px] bg-white/[0.045] sm:-ml-8 lg:-ml-10"></div>
        </div>
      </div>

      <div className="container-site relative py-20">
        <div className="max-w-[620px] md:pl-[95px]">
          <p className="font-display text-[13px] font-medium uppercase tracking-[0.16em] text-gold sm:text-[15px]" data-reveal>{site.tagline}</p>
          <h1
            className="mt-5 font-display text-[clamp(40px,5.6vw,68px)] font-semibold leading-[1.06] tracking-[-0.03em] text-white"
            data-reveal
            style={delay(80)}
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-white/85" data-reveal style={delay(160)}>{hero.text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row" data-reveal style={delay(240)}>
            <a href="#contact" className="btn-primary">Start your project</a>
            <a href="#services" className="btn-ghost">Our services</a>
          </div>
        </div>
      </div>

      <ul className="absolute bottom-8 left-0 right-0 hidden md:block" aria-label="Quick contact">
        <li className="container-site flex gap-7 pl-[calc(1.25rem+10px)] sm:pl-[calc(2rem+10px)] lg:pl-[calc(2.5rem+10px)]">
          {quick.map(({ icon: Icon, label, href, external }) => (
            <a key={label} href={href} aria-label={label} title={label} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
              className="text-gold transition-colors hover:text-white">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          ))}
        </li>
      </ul>
    </section>
  );
}
