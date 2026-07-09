import logo from "../../assets/logo_cropped.png";

export default function Footer() {
  const cols = [
    {
      h: "Product",
      links: ["Screening", "Ranking", "Parsing", "Analytics", "Bias detection"],
    },
    { h: "Company", links: ["About", "Careers", "Customers", "Press", "Contact"] },
    { h: "Resources", links: ["Docs", "Changelog", "Guides", "Security", "Status"] },
  ];
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page py-16">
        <div className="grid lg:grid-cols-[1.4fr_repeat(3,1fr)] gap-12">
          <div>
            <img 
              src={logo} 
              alt="HireSense AI" 
              className="h-10 w-auto object-contain object-left" 
            />
            <p className="mt-5 text-foreground/65 max-w-sm leading-relaxed">
              HireSense AI is the hiring intelligence platform for teams that want to screen
              smarter and hire fairer.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="font-display text-lg text-primary mb-4">{c.h}</h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-foreground/65 hover:text-foreground transition-colors text-sm"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-foreground/55">
          <p>© {new Date().getFullYear()} HireSense AI, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
