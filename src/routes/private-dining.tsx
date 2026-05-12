import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import privImg from "@/assets/private-dining.jpg";
import architectureImg from "@/assets/architecture.jpg";

export const Route = createFileRoute("/private-dining")({
  head: () => ({
    meta: [
      { title: "Private Dining — Kuntha" },
      { name: "description", content: "Intimate private dining rooms, weddings and corporate gatherings — composed by the Kuntha kitchen and tea house." },
      { property: "og:title", content: "Private Dining — Kuntha" },
      { property: "og:description", content: "Intimate private dining and celebrations." },
      { property: "og:image", content: privImg },
    ],
  }),
  component: Priv,
});

function Priv() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Private Rooms"
        title={<>A room of <em>your own</em>.</>}
        subtitle="Three private spaces, each with its own garden, tea pavilion and dedicated kitchen team."
        image={privImg}
      />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto space-y-24">
        {[
          { n: "The Kithul Room", seats: "8–14 guests", d: "Open to the courtyard, lit by candle and palm shadow.", img: privImg },
          { n: "The Library", seats: "4–8 guests", d: "Walls of monsoon-stained teak; the most intimate of the three.", img: architectureImg },
          { n: "The Garden Pavilion", seats: "20–60 guests", d: "An open-air room for weddings, brand suppers and celebrations.", img: privImg },
        ].map((r, i) => (
          <article key={r.n} className="grid md:grid-cols-12 gap-12 items-center">
            <div className={`md:col-span-7 image-mask aspect-[4/3] rounded-sm ${i % 2 ? "md:order-2" : ""}`}>
              <img src={r.img} alt={r.n} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
              <p className="eyebrow mb-4">{`0${i + 1} · ${r.seats}`}</p>
              <h3 className="headline text-4xl md:text-5xl mb-5">{r.n}</h3>
              <p className="text-tea-beige/65 font-light leading-relaxed mb-8">{r.d}</p>
              <Link to="/contact" className="link-underline eyebrow text-cinnamon">Inquire</Link>
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
