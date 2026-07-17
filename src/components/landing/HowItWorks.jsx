export default function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Import your role",
      copy: "Bring in a job description or build one in HireSense. We infer must-haves, nice-to-haves, and screening signals automatically.",
    },
    {
      n: "02",
      title: "Ingest every applicant",
      copy: "Upload resumes or connect your ATS. HireSense parses, deduplicates, and enriches each profile in seconds.",
    },
    {
      n: "03",
      title: "Rank with explainable AI",
      copy: "Every candidate gets a match score with a clear rationale — evidence you can share with hiring managers.",
    },
    {
      n: "04",
      title: "Shortlist and outreach",
      copy: "Push the top matches straight into your workflow, with bias checks running quietly in the background.",
    },
  ];
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container-page">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4 text-primary-foreground/60">How it works</p>
          <h2 className="font-display text-4xl lg:text-5xl">
            From 2,000 resumes to a shortlist you trust.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl p-7 border border-primary-foreground/15 bg-primary-foreground/5"
            >
              <div className="font-display text-4xl text-primary-foreground/70">{s.n}</div>
              <h3 className="font-display text-2xl mt-6">{s.title}</h3>
              <p className="mt-3 text-primary-foreground/70 leading-relaxed">{s.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
