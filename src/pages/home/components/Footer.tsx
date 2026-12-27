import { Mail, MapPin, Phone } from 'lucide-react';
import { contact, navLinks, services, site, socials } from '@/data/site';
import Logo from '@/components/Logo';
import { SocialGlyph } from '@/components/icons';

export default function Footer() {
  return (
    <footer className="text-white/80">
      <div className="texture-dark pb-14 pt-16 md:pt-20">
        <div className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_0.85fr_1.1fr] lg:gap-10">
          <div>
            <a href="#top" aria-label="Back to top" className="inline-block"><Logo className="h-9 w-auto" /></a>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.6]">
              A graphic design studio in Leeds, working with clients across the UK and worldwide.
            </p>
            <ul className="mt-6 space-y-3 text-[15px]">
              <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><span>{contact.addressLines.join(', ')}</span></li>
              <li className="flex gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={`tel:${contact.phoneHref}`} className="transition-colors hover:text-gold">{contact.phone}</a></li>
              <li className="flex gap-3"><Mail className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-gold">{contact.email}</a></li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[20px] font-medium !text-white">Quick links</h2>
            <ul className="mt-5 space-y-2.5 text-[16px]">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="group inline-flex items-center gap-2.5 transition-colors hover:text-gold"><span className="h-px w-2.5 bg-gold" aria-hidden="true"></span>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[20px] font-medium !text-white">Services</h2>
            <ul className="mt-5 space-y-2.5 text-[16px]">
              {services.map((s) => (
                <li key={s.title}><a href="#services" className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"><span className="h-px w-2.5 bg-gold" aria-hidden="true"></span>{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[20px] font-medium !text-white">Find us</h2>
            <div className="mt-5 overflow-hidden border border-white/10">
              <iframe
                title="Map showing the J Squared studio at 83 Roseville Road, Leeds"
                src={contact.mapEmbed}
                className="block h-[190px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink py-6 text-[13px] text-white/65">
        <div className="container-site flex flex-col gap-3 font-display sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright &copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <p>
              Website built by{' '}
              <a href="https://creativedleading.co.uk" target="_blank" rel="noopener" className="font-medium text-white underline-offset-4 transition-colors hover:text-gold hover:underline">
                creativedleading.co.uk
              </a>
            </p>
            {socials.length > 0 && (
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                    className="flex h-7 w-7 items-center justify-center bg-white text-ink transition-colors hover:bg-gold">
                    <SocialGlyph name={s.icon} className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
