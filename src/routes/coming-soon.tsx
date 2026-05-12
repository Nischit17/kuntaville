import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Layout } from "@/components/site/Layout";
import heroImg from "@/assets/hero-plantation.jpg";

export const Route = createFileRoute("/coming-soon")({
  head: () => ({
    meta: [
      { title: "Coming Soon — Kuntha" },
      { name: "description", content: "A new Kuntha chapter unfolds soon. Join the quiet list." },
      { property: "og:title", content: "Coming Soon — Kuntha" },
      { property: "og:description", content: "A new chapter unfolds soon." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: ComingSoon,
});

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s };
}

function ComingSoon() {
  const target = new Date(Date.now() + 1000 * 60 * 60 * 24 * 42).getTime();
  const { d, h, m, s } = useCountdown(target);

  return (
    <Layout>
      <section className="relative h-screen min-h-[760px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="" className="w-full h-full object-cover opacity-30 anim-reveal" />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-black/40 to-warm-black" />
        </div>
        <div className="relative z-10 max-w-3xl text-center px-6">
          <p className="eyebrow mb-8 anim-fade-up">A New Chapter</p>
          <h1 className="headline text-5xl md:text-8xl anim-fade-up delay-1">Unfolding, <em>slowly</em>.</h1>
          <p className="mt-8 text-tea-beige/65 max-w-md mx-auto font-light anim-fade-up delay-2">
            The next Kuntha house opens in the highlands of Ella. Join the quiet list to
            be the first received.
          </p>

          <div className="mt-14 grid grid-cols-4 gap-4 max-w-md mx-auto anim-fade-up delay-3">
            {[
              { v: d, l: "Days" }, { v: h, l: "Hours" }, { v: m, l: "Min" }, { v: s, l: "Sec" }
            ].map((u) => (
              <div key={u.l} className="border border-border rounded-sm py-5 bg-card/40">
                <p className="font-serif text-3xl md:text-4xl text-cinnamon">{String(u.v).padStart(2,"0")}</p>
                <p className="eyebrow text-tea-beige/40 mt-2">{u.l}</p>
              </div>
            ))}
          </div>

          <form className="mt-12 flex max-w-md mx-auto border-b border-border pb-2 anim-fade-up delay-4" onSubmit={(e)=>e.preventDefault()}>
            <input type="email" placeholder="Your email" className="flex-1 bg-transparent text-sm font-light placeholder:text-tea-beige/40 focus:outline-none" />
            <button className="eyebrow text-cinnamon">Join →</button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
