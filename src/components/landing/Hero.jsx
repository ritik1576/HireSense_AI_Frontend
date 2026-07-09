import { ArrowRight, ArrowUpRight, BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import dashboardImg from "../../assets/dashboard.jpg";

function FloatingStat({ className, label, value, accent }) {
  return (
    <div
      className={`hidden sm:flex card-soft px-4 py-3 items-center gap-3 ${className ?? ""}`}
      style={{ backdropFilter: "blur(6px)" }}
    >
      <div
        className={`h-9 w-9 rounded-full grid place-items-center ${
          accent ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
        }`}
      >
        <Sparkles size={16} />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-widest text-foreground/55">{label}</div>
        <div className="font-display text-xl text-primary leading-none mt-0.5">{value}</div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center pt-14 lg:pt-24 pb-20 lg:pb-28">
        <div className="fade-up">
          <p className="eyebrow mb-6">Hiring intelligence platform</p>
          <h1 className="font-display text-[2.6rem] sm:text-6xl lg:text-[4.5rem] leading-[1.02] text-primary">
            AI-Powered <br />
            Hiring Intelligence.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-foreground/70 leading-relaxed">
            Screen resumes, rank candidates, and discover the best talent faster with
            intelligent AI matching — built for recruiters who care about the humans behind
            every application.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#cta" className="btn-primary">
              Request a demo <ArrowRight size={16} />
            </a>
            <a href="#product" className="btn-ghost">
              See how it works <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-foreground/60">
            <div className="flex items-center gap-2">
              <BadgeCheck size={16} className="text-primary" />
              14-day free pilot
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-primary" />
              SOC 2 &amp; GDPR
            </div>
          </div>
        </div>

        <div className="relative fade-up" style={{ animationDelay: "120ms" }}>
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-surface-strong/60 blur-2xl" />
          <div className="card-soft overflow-hidden">
            <img
              src={dashboardImg}
              alt="HireSense AI recruiter dashboard showing ranked candidates and match insights"
              width={1600}
              height={1200}
              className="w-full h-auto"
            />
          </div>
          <FloatingStat
            className="absolute -left-4 sm:-left-8 top-8"
            label="Time-to-shortlist"
            value="−68%"
          />
          <FloatingStat
            className="absolute -right-3 sm:-right-8 bottom-10"
            label="Top match"
            value="94%"
            accent
          />
        </div>
      </div>
    </section>
  );
}
