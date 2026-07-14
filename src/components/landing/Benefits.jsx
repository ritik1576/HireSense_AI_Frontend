import { Check } from "lucide-react";

function BenefitCard({ eyebrow, title, items, variant }) {
  const isAccent = variant === "accent";
  return (
    <div
      className={`rounded-3xl p-9 lg:p-12 border ${
        isAccent
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-card text-foreground border-border"
      }`}
    >
      <p
        className={`eyebrow mb-4 ${isAccent ? "text-primary-foreground/60" : ""}`}
      >
        {eyebrow}
      </p>
      <h3 className="font-display text-3xl lg:text-4xl leading-tight">{title}</h3>
      <ul className="mt-8 space-y-4">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className={`mt-1 h-5 w-5 rounded-full grid place-items-center shrink-0 ${
                isAccent
                  ? "bg-accent text-accent-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            <span className={isAccent ? "text-primary-foreground/85" : "text-foreground/75"}>
              {i}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Benefits() {
  const recruiter = [
    "Cut time-to-shortlist by up to 70%",
    "Defensible, explainable ranking decisions",
    "Bias risk flagged before it reaches candidates",
    "Analytics that show which sources actually convert",
  ];
  const candidate = [
    "Every resume is read — not filtered by keyword luck",
    "Fair, criteria-based evaluation across the funnel",
    "Faster responses and a more human process",
    "Transparent feedback signals when you opt in",
  ];
  return (
    <section id="for-recruiters" className="py-24 lg:py-32 bg-surface">
      <div className="container-page grid lg:grid-cols-2 gap-8">
        <BenefitCard
          eyebrow="For recruiters"
          title="Spend your time on people, not spreadsheets."
          items={recruiter}
          variant="light"
        />
        <BenefitCard
          eyebrow="For candidates"
          title="A hiring process that reads every word."
          items={candidate}
          variant="accent"
        />
      </div>
    </section>
  );
}
