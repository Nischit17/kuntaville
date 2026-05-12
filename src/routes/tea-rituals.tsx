import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import teaImg from "@/assets/tea-pour.jpg";
import leavesImg from "@/assets/tea-leaves.jpg";
import botImg from "@/assets/botanicals.jpg";

export const Route = createFileRoute("/tea-rituals")({
  head: () => ({
    meta: [
      { title: "Tea Rituals — Kuntha" },
      { name: "description", content: "A six-stage Sri Lankan tea ceremony — botanical ingredients, choreographed pours, meditative pauses." },
      { property: "og:title", content: "Tea Rituals — Kuntha" },
      { property: "og:description", content: "A six-stage tea ceremony at Kuntha." },
      { property: "og:image", content: teaImg },
    ],
  }),
  component: TeaRituals,
});

const stages = [
  { n: "01", t: "Awakening the Leaf", d: "Mountain spring water, warmed slowly to seventy-eight degrees, poured to wake the tea." },
  { n: "02", t: "The First Breath", d: "A discarded pour — the leaf's first sigh, returned to the soil." },
  { n: "03", t: "Heat & Bloom", d: "The full pour begins. The colour opens like a slow dawn." },
  { n: "04", t: "The Quiet Pause", d: "Three minutes of silence. We look only at the cup." },
  { n: "05", t: "The Long Sip", d: "Held in the mouth, breathed through the nose, felt in the chest." },
  { n: "06", t: "Infinite Resonance", d: "A second steep, sweeter and stranger. The ritual's farewell." },
];

function TeaRituals() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Six Stages"
        title={<>The <em>ceremony</em> of a single pour.</>}
        subtitle="A choreographed ninety minutes — heat, water, time, and quiet attention."
        image={teaImg}
      />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="space-y-20">
          {stages.map((s, i) => (
            <div key={s.n} className={`grid md:grid-cols-12 gap-10 items-start ${i % 2 ? "md:pl-24" : ""}`}>
              <div className="md:col-span-2">
                <p className="font-serif text-5xl md:text-6xl text-cinnamon">{s.n}</p>
              </div>
              <div className="md:col-span-10">
                <h3 className="headline text-3xl md:text-4xl mb-4">{s.t}</h3>
                <p className="text-tea-beige/65 font-light leading-relaxed max-w-xl">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="image-mask aspect-[4/5] rounded-sm">
            <img src={leavesImg} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="image-mask aspect-[4/5] rounded-sm md:mt-12">
            <img src={botImg} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
