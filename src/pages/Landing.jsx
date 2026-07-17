import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import Benefits from "../components/landing/Benefits";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";

import dashboardImg from "../assets/dashboard.jpg";
import rankingImg from "../assets/ranking.jpg";
import parsingImg from "../assets/parsing.jpg";
import analyticsImg from "../assets/analytics.jpg";

function LogoCloud() {
  const logos = ["NORTHWIND", "Lattice", "PARABOLA", "Vermont Co.", "helix", "Coriander"];
  return (
    <section className="pb-16">
      <div className="container-page">
        <p className="text-center text-sm text-foreground/55 mb-8">
          Trusted by hiring teams at fast-growing companies worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70">
          {logos.map((l) => (
            <span
              key={l}
              className="font-display text-xl sm:text-2xl text-foreground/70 tracking-tight"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  const items = [
    {
      tag: "Screening",
      title: "Rank every applicant in seconds.",
      copy: "HireSense reads every resume, matches it to your role, and produces an explainable score you can defend in any hiring review.",
      img: rankingImg,
    },
    {
      tag: "Parsing",
      title: "Structured data from any resume.",
      copy: "Skills, experience, education, and gaps — extracted cleanly from PDFs, DOCX, and scanned files, ready to sync with your ATS.",
      img: parsingImg,
    },
    {
      tag: "Analytics",
      title: "See what's working across your funnel.",
      copy: "Track time-to-hire, pass-through rates, and source quality. Spot the roles that need attention before they slip.",
      img: analyticsImg,
    },
  ];
  return (
    <section id="product" className="py-24 lg:py-32 bg-surface">
      <div className="container-page">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">The product</p>
          <h2 className="font-display text-4xl lg:text-5xl text-primary">
            One workspace for the entire screening loop.
          </h2>
        </div>
        <div className="space-y-24 lg:space-y-32">
          {items.map((it, i) => (
            <div
              key={it.title}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div>
                <span className="eyebrow text-accent">{it.tag}</span>
                <h3 className="font-display text-3xl lg:text-4xl text-primary mt-3">
                  {it.title}
                </h3>
                <p className="mt-5 text-foreground/70 text-lg leading-relaxed max-w-lg">
                  {it.copy}
                </p>
                <a href="#cta" className="btn-outline mt-7">
                  Explore <ArrowRight size={16} />
                </a>
              </div>
              <div className="card-soft overflow-hidden">
                <img
                  src={it.img}
                  alt={it.title}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardPreview() {
  const ref = useRef(null);
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const progress = 1 - Math.min(Math.max(rect.top / window.innerHeight, 0), 1);
      setY(progress * -20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-4">Inside HireSense</p>
          <h2 className="font-display text-4xl lg:text-5xl text-primary">
            A workspace designed for hiring decisions.
          </h2>
          <p className="mt-5 text-foreground/70 text-lg">
            Ranked candidates, parsed resumes, match insights, and bias signals — in one calm,
            recruiter-first interface.
          </p>
        </div>
        <div
          ref={ref}
          className="card-soft overflow-hidden rounded-3xl will-change-transform mx-2 sm:mx-0 border border-border/50 shadow-2xl"
          style={{ transform: `translateY(${y}px)` }}
        >
          <img
            src={dashboardImg}
            alt="HireSense workspace preview"
            width={1600}
            height={1200}
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <ProductShowcase />
        <Features />
        <HowItWorks />
        <Benefits />
        <DashboardPreview />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
