import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="pb-24 lg:pb-32">
      <div className="container-page">
        <div className="rounded-[2rem] bg-primary text-primary-foreground p-10 lg:p-16 relative overflow-hidden">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklab, var(--color-accent) 60%, transparent), transparent)",
            }}
          />
          <div className="relative max-w-2xl">
            <p className="eyebrow mb-4 text-primary-foreground/60">Get started</p>
            <h2 className="font-display text-4xl lg:text-6xl leading-[1.05]">
              See HireSense on your own pipeline.
            </h2>
            <p className="mt-6 text-primary-foreground/75 text-lg max-w-lg">
              Bring an open role and we'll show you a ranked shortlist in under 10 minutes —
              with the reasoning behind every score.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3.5 font-medium hover:brightness-105 transition"
              >
                Request a demo <ArrowRight size={16} />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3.5 font-medium hover:bg-primary-foreground/10 transition"
              >
                Start a free pilot
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
