import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/site';
import Logo from '@/components/Logo';

// Transparent over the hero, then a solid charcoal bar once the page scrolls. Menu sits on the right beside "Get a quote".
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#top');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 40);
      let current = '#top';
      for (const l of navLinks) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= 120) current = l.href;
      }
      setActive(current);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape or when the screen grows to desktop size; lock page scroll while open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (innerWidth >= 1024) setOpen(false); };
    addEventListener('keydown', onKey);
    addEventListener('resize', onResize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('resize', onResize);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]' : 'bg-transparent'}`}>
      <div className="container-site flex h-[72px] items-center justify-between gap-4 lg:h-[80px]">
        <a href="#top" aria-label="Jsquaredlogistics home" className="flex h-full shrink-0 items-center">
          <Logo className="h-8 w-auto sm:h-9" />
        </a>

        <div className="flex items-center gap-3 lg:gap-8">
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`relative py-2 font-display text-[14px] font-medium uppercase tracking-[0.06em] text-white transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform hover:text-gold ${active === l.href ? 'after:scale-x-100' : 'after:scale-x-0'}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn-ghost hidden !px-5 !py-2.5 sm:inline-flex">Get a quote</a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-white hover:bg-white/10 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-site flex h-[calc(100svh-72px)] flex-col overflow-y-auto pb-10 pt-4 lg:hidden">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 font-display text-[26px] font-medium text-white hover:text-gold">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-8 w-full">Get a quote</a>
        </nav>
      )}
    </header>
  );
}
