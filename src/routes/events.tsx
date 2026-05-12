import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import teaImg from "@/assets/tea-pour.jpg";
import wellImg from "@/assets/wellness.jpg";
import botImg from "@/assets/botanicals.jpg";
import architectureImg from "@/assets/architecture.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Kuntha" },
      { name: "description", content: "Cultural evenings, tea ceremonies, yoga sessions and seasonal gatherings at Kuntha." },
      { property: "og:title", content: "Events — Kuntha" },
      { property: "og:description", content: "Cultural evenings & wellness gatherings." },
      { property: "og:image", content: architectureImg },
    ],
  }),
  component: Events,
});

const events = [
  { date: "Fri 24 May", time: "19:00", title: "The Monsoon Dinner", tag: "Tasting", img: botImg, d: "An eight-course rain-season menu with chef Anika at the open kitchen counter." },
  { date: "Sat 01 Jun", time: "07:00", title: "Sunrise Tea Ceremony", tag: "Ritual", img: teaImg, d: "A silent ninety-minute pour in the monastery garden, followed by congee." },
  { date: "Sun 09 Jun", time: "09:00", title: "Forest Yoga & Bath", tag: "Wellness", img: wellImg, d: "Movement under the kithul palms, herbal steam, single-origin breakfast." },
  { date: "Sat 22 Jun", time: "20:00", title: "Fire & Song", tag: "Cultural", img: architectureImg, d: "An evening of Kandyan drum, candlelight & a four-course tasting." },
];

function Events() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Gather"
        title={<>Slow evenings,<br /> <em>shared</em>.</>}
        subtitle="A seasonal calendar of dinners, ceremonies and quiet gatherings — limited to twelve guests, by candlelight."
      />

      <section className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="space-y-6">
          {events.map((e) => (
            <article key={e.title} className="group grid md:grid-cols-12 gap-8 items-center p-6 md:p-8 border border-border rounded-sm hover:border-cinnamon/60 transition-all bg-card/30">
              <div className="md:col-span-3 image-mask aspect-[4/3] rounded-sm">
                <img src={e.img} alt={e.title} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-2">
                <p className="font-serif text-2xl text-cinnamon">{e.date}</p>
                <p className="text-xs text-tea-beige/50">{e.time}</p>
              </div>
              <div className="md:col-span-5">
                <p className="eyebrow text-tea-beige/40 mb-2">{e.tag}</p>
                <h3 className="font-serif text-2xl md:text-3xl group-hover:text-cinnamon transition-colors">{e.title}</h3>
                <p className="text-sm text-tea-beige/55 font-light mt-2 leading-relaxed">{e.d}</p>
              </div>
              <div className="md:col-span-2 flex md:justify-end">
                <button className="eyebrow text-cinnamon link-underline">Reserve</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
