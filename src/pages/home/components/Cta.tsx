export default function Cta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img src="/media/services/packaging.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_40%]" />
      <div className="absolute inset-0 -z-10 bg-ink/55" aria-hidden="true"></div>
      <div className="container-site py-16 md:py-24">
        <div className="max-w-[580px] bg-ink/90 p-8 text-white sm:p-12" data-reveal>
          <p className="font-display text-[13px] font-medium uppercase tracking-[0.14em] text-gold sm:text-[15px]">Ready for a project?</p>
          <h2 className="h-section mt-5 !text-white">Let's design something worth sharing</h2>
          <p className="mt-6 text-[16px] leading-[1.6] text-white/85">
            Tell us about your business and what you need. We'll reply within one working day with ideas, timings and a clear quote.
          </p>
          <a href="#contact" className="btn-primary mt-9">Get started</a>
        </div>
      </div>
    </section>
  );
}
