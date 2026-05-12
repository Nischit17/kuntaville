import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <div className="grain" aria-hidden />
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative pt-44 pb-24 md:pt-56 md:pb-32 px-6 overflow-hidden">
      {image && (
        <div className="absolute inset-0 -z-10">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover opacity-25 anim-reveal"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-black/60 via-warm-black/40 to-warm-black" />
        </div>
      )}
      <div className="max-w-5xl mx-auto text-center">
        {eyebrow && <p className="eyebrow mb-6 anim-fade-up">{eyebrow}</p>}
        <h1 className="headline text-5xl md:text-7xl lg:text-8xl anim-fade-up delay-1">{title}</h1>
        {subtitle && (
          <p className="mt-8 text-tea-beige/70 max-w-xl mx-auto leading-relaxed anim-fade-up delay-2">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
