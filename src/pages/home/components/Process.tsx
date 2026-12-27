import { Lightbulb, MessagesSquare, PackageCheck, PenTool } from 'lucide-react';
import { delay } from '@/lib/delay';
import { processSteps } from '@/data/site';

const icons = [MessagesSquare, Lightbulb, PenTool, PackageCheck];

// "How it works": icons, no step numbers (Elvis's earlier choice).
export default function Process() {
  return (
    <section id="process" className="bg-paper-deep py-20 md:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-[640px] text-center" data-reveal>
          <span className="rule mx-auto" aria-hidden="true"></span>
          <h2 className="h-section mt-6">How it works</h2>
          <p className="lead mt-5">
            Whether it's a logo, a brochure or a full brand rollout, you always know what's happening, what we need from you and when the next files land.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.n} className="flex gap-4" data-reveal style={delay(i * 80)}>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-white text-gold-dark shadow-[0_10px_30px_-15px_rgba(30,28,31,0.35)]">
                  <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="h-card">{s.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
