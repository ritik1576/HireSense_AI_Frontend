import { ScanLine, ListOrdered, FileText, Sparkles, ShieldCheck, LineChart } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: ScanLine,
      title: "AI Resume Screening",
      copy: "Screen thousands of applications against your role in minutes, not weeks.",
    },
    {
      icon: ListOrdered,
      title: "Candidate Ranking",
      copy: "A defensible match score for every candidate, tuned to how your team actually hires.",
    },
    {
      icon: FileText,
      title: "Resume Parsing",
      copy: "Turn any PDF or DOCX into clean, structured candidate data your ATS can use.",
    },
    {
      icon: Sparkles,
      title: "Explainable AI Insights",
      copy: "Every ranking comes with the reasoning — no black boxes, no guesswork.",
    },
    {
      icon: ShieldCheck,
      title: "Bias Risk Detection",
      copy: "Flag gendered language, demographic proxies, and risky phrasing before you post.",
    },
    {
      icon: LineChart,
      title: "Recruiter Analytics",
      copy: "Understand pipeline health, source quality, and where your funnel leaks.",
    },
  ];
  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Features</p>
            <h2 className="font-display text-4xl lg:text-5xl text-primary">
              Everything a modern hiring team needs.
            </h2>
          </div>
          <p className="max-w-md text-foreground/65">
            Purpose-built for recruiters and hiring managers — not a generic AI wrapper bolted
            onto a form.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-soft p-7 transition-transform hover:-translate-y-1"
            >
              <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center mb-6">
                <f.icon size={20} />
              </div>
              <h3 className="font-display text-2xl text-primary">{f.title}</h3>
              <p className="mt-3 text-foreground/70 leading-relaxed">{f.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
