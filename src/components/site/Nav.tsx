import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/tea-experience", label: "Ceylon Tea" },
  { to: "/kuntha-at-home", label: "At Home" },
  { to: "/our-story", label: "Story" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-2rem)] max-w-6xl">
        <div
          className={`glass border border-border rounded-full px-6 md:px-8 py-3.5 flex items-center justify-between transition-all duration-500 ${
            scrolled ? "shadow-2xl shadow-black/40" : ""
          }`}
        >
          <Link to="/" className="font-serif text-xl tracking-[0.28em] uppercase">
            Kunthaville
          </Link>
          <div className="hidden lg:flex items-center gap-9 text-[10px] uppercase tracking-[0.22em] font-medium text-foreground/70">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="hover:text-cinnamon transition-colors duration-300"
                activeProps={{ className: "text-cinnamon" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/reservation"
              className="hidden md:inline-flex bg-cinnamon/15 hover:bg-cinnamon/25 border border-cinnamon/40 px-5 py-2 rounded-full text-[10px] uppercase tracking-[0.22em] transition-all"
            >
              Reserve
            </Link>
            <button
              className="lg:hidden p-2 -mr-2"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen mobile overlay */}
      <div
        className={`fixed inset-0 z-[90] glass transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center px-8 py-7">
          <span className="font-serif text-xl tracking-[0.28em] uppercase">Kunthaville</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
            <X className="size-5" />
          </button>
        </div>
        <div className="flex flex-col items-start gap-6 px-10 mt-12">
          {links.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-serif text-5xl md:text-6xl headline anim-fade-up"
              style={{ animationDelay: `${0.1 + i * 0.07}s` }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/reservation"
            onClick={() => setOpen(false)}
            className="mt-10 eyebrow border border-cinnamon/40 px-6 py-3 rounded-full text-cinnamon"
          >
            Reserve a Table
          </Link>
        </div>
      </div>
    </>
  );
}
