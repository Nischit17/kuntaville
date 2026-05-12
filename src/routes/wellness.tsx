import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import wellImg from "@/assets/wellness.jpg";
import botImg from "@/assets/botanicals.jpg";

export const Route = createFileRoute("/wellness")({
  head: () => ({
    meta: [
      { title: "Wellness — Kuntha" },
      { name: "description", content: "Tropical wellness retreats — meditation, yoga, herbal apothecary and tea-led mindfulness rituals." },
      { property: "og:title", content: "Wellness — Kuntha" },
      { property: "og:description", content: "Tropical wellness retreats and tea mindfulness." },
      { property: "og:image", content: wellImg },
    ],
  }),
  component: Wellness,
});

function Wellness() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Sanctuary"
        title={<>The architecture <em>of breath</em>.</>}
        subtitle="A garden retreat where movement, herbal medicine and the slow theatre of tea meet — composed for stillness."
        image={wellImg}
      />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { n: "Meditation", d: "Daily silent sittings under the kithul canopy, guided by our resident teacher." },
            { n: "Yin & Forest Yoga", d: "Slow, supported sequences set to monsoon birdsong." },
            { n: "Herbal Apothecary", d: "Custom tonics and steams blended from the wet-zone garden." },
            { n: "Tea Mindfulness", d: "A ninety-minute single-pour ceremony, attention as offering." },
            { n: "Sound Bathing", d: "Bronze bowls and conch under the open pavilion at twilight." },
            { n: "Quiet Walks", d: "A guided four-kilometre forest walk, ending with cold coconut." },
          ].map((p) => (
            <div key={p.n} className="border-t border-border pt-6">
              <h4 className="font-serif text-2xl mb-3">{p.n}</h4>
              <p className="text-sm text-tea-beige/55 font-light leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
          <div className="image-mask aspect-[4/5] rounded-sm">
            <img src={botImg} alt="" loading="lazy" className="w-full h-full object-cover"/>
          </div>
          <div>
            <p className="eyebrow mb-6">A Three-Day Retreat</p>
            <h2 className="headline text-4xl md:text-5xl mb-6">The <em>Stillwater</em> retreat.</h2>
            <p className="text-tea-beige/70 font-light leading-relaxed mb-4">
              Three days of silent mornings, plant-based meals, daily tea ceremony and
              long forest walks. Twelve guests at a time, four times a year.
            </p>
            <p className="text-cinnamon font-serif text-2xl mt-8">From LKR 86,000</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
