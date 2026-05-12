import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import teaImg from "@/assets/tea-pour.jpg";
import dishImg from "@/assets/dish.jpg";
import wellImg from "@/assets/wellness.jpg";
import botImg from "@/assets/botanicals.jpg";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Kuntha" },
      { name: "description", content: "Slow editorial dispatches on Sri Lankan tea culture, plant-based gastronomy and tropical wellness." },
      { property: "og:title", content: "Journal — Kuntha" },
      { property: "og:description", content: "Editorial dispatches from the Kuntha house." },
      { property: "og:image", content: teaImg },
    ],
  }),
  component: Journal,
});

const articles = [
  { title: "On the slow art of pouring", tag: "Tea", date: "May 2026", excerpt: "Why the height of the kettle matters more than the leaf itself.", img: teaImg, big: true },
  { title: "A return to wood smoke", tag: "Cuisine", date: "April 2026", excerpt: "How coconut wood transformed our kitchen — and our patience.", img: dishImg },
  { title: "The garden as apothecary", tag: "Wellness", date: "April 2026", excerpt: "Eleven plants that taught us to listen.", img: wellImg },
  { title: "Cardamom, in three pours", tag: "Botanicals", date: "March 2026", excerpt: "An unexpected tasting note found in our highland Uva.", img: botImg },
];

function Journal() {
  return (
    <Layout>
      <PageHeader
        eyebrow="The Journal"
        title={<>Quiet <em>dispatches</em>.</>}
        subtitle="Tea, gastronomy, garden — written slowly, published rarely."
      />

      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <Link to="." className="group grid md:grid-cols-12 gap-10 mb-24 items-center">
          <div className="md:col-span-7 image-mask aspect-[16/10] rounded-sm">
            <img src={articles[0].img} alt={articles[0].title} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow mb-4">{articles[0].tag} · {articles[0].date}</p>
            <h2 className="headline text-4xl md:text-5xl mb-6 group-hover:text-cinnamon transition-colors">{articles[0].title}</h2>
            <p className="text-tea-beige/65 font-light leading-relaxed mb-6">{articles[0].excerpt}</p>
            <span className="link-underline eyebrow text-cinnamon">Read</span>
          </div>
        </Link>

        <div className="grid md:grid-cols-3 gap-10">
          {articles.slice(1).map((a) => (
            <article key={a.title} className="group">
              <div className="image-mask aspect-[4/5] rounded-sm mb-5">
                <img src={a.img} alt={a.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="eyebrow text-tea-beige/40 mb-2">{a.tag} · {a.date}</p>
              <h3 className="font-serif text-2xl group-hover:text-cinnamon transition-colors">{a.title}</h3>
              <p className="text-sm text-tea-beige/55 font-light leading-relaxed mt-2">{a.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
