import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo_cropped.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled ? "bg-background/85 backdrop-blur border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container-page flex items-center justify-between h-18 py-4">
        <a href="#" className="flex items-center gap-2">
          <img 
            src={logo} 
            alt="HireSense AI" 
            className="h-14 w-auto object-contain object-left" 
          />
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {["Product", "Features", "How it works", "For recruiters", "Pricing"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-4 py-2 text-sm font-medium text-foreground/75 hover:text-foreground transition-colors"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <a href="#" className="btn-ghost text-sm">Sign in</a>
          <a href="#cta" className="btn-primary text-sm">Request a demo</a>
        </div>
        <button
          className="md:hidden p-2 -mr-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container-page py-4 flex flex-col gap-1">
            {["Product", "Features", "How it works", "For recruiters", "Pricing"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setOpen(false)}
                className="px-2 py-2.5 text-base font-medium"
              >
                {l}
              </a>
            ))}
            <a href="#cta" className="btn-primary mt-2 justify-center">Request a demo</a>
          </div>
        </div>
      )}
    </header>
  );
}
