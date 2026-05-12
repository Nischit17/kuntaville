import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import teaImg from "@/assets/tea-pour.jpg";
import dishImg from "@/assets/dish.jpg";
import wellImg from "@/assets/wellness.jpg";
import architectureImg from "@/assets/architecture.jpg";
import privImg from "@/assets/private-dining.jpg";
import botImg from "@/assets/botanicals.jpg";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Kuntha" },
      { name: "description", content: "A digital atlas of every Kuntha experience — dining, tea, wellness, architecture, events and culture." },
      { property: "og:title", content: "Experience — Kuntha" },
      { property: "og:description", content: "A digital atlas of every Kuntha experience." },
      { property: "og:image", content: architectureImg },
    ],
  }),
  component: Experience,
});

const all = [
  { to: "/menu" as const, t: "The Kitchen", d: "Plant-based fine dining of the wet zone.", img: dishImg },
  { to: "/tea-experience" as const, t: "The Tea House", d: "Six rare single-origin pours.", img: teaImg },
  { to: "/wellness" as const, t: "The Sanctuary", d: "Movement, herbal medicine, breath.", img: wellImg },
  { to: "/private-dining" as const, t: "Private Rooms", d: "Three intimate spaces, one garden.", img: privImg },
  { to: "/events" as const, t: "Cultural Evenings", d: "Drum, candle and seasonal supper.", img: botImg },
  { to: "/our-story" as const, t: "The House", d: "Architecture, history, philosophy.", img: architectureImg },
];

function Experience() {
  return (
    <Layout>
      <PageHeader
        eyebrow="A Digital Atlas"
        title={<>Every doorway <em>opens</em> here.</>}
        subtitle="Six rooms of the Kuntha experience. Step into any one to begin."
        image={architectureImg}
      />

      <section className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {all.map((a, i) => (
            <Link key={a.t} to={a.to} className="group relative block image-mask aspect-[4/5] rounded-sm overflow-hidden">
              <img src={a.img} alt={a.t} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="eyebrow mb-3 text-tea-beige/60">{`0${i + 1}`}</p>
                <h3 className="headline text-3xl md:text-4xl mb-2">{a.t}</h3>
                <p className="text-sm text-tea-beige/65 font-light">{a.d}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
