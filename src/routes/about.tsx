import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import architectureImg from "@/assets/architecture.jpg";
import leavesImg from "@/assets/tea-leaves.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kuntha" },
      { name: "description", content: "The philosophy, heritage and architecture behind Kuntha — a Sri Lankan tea house & plant-based dining sanctuary." },
      { property: "og:title", content: "About — Kuntha" },
      { property: "og:description", content: "Heritage, philosophy and architecture of Kuntha." },
      { property: "og:image", content: architectureImg },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <PageHeader
        eyebrow="The House"
        title={<>An island,<br /> <em>distilled.</em></>}
        subtitle="Kuntha is a sensory archive of Sri Lankan hospitality — a place where heritage, architecture and botanical artistry meet in quiet conversation."
        image={architectureImg}
      />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7 image-mask aspect-[4/5] rounded-sm">
            <img src={leavesImg} alt="Hands holding tea leaves" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow mb-6">Founders</p>
            <h2 className="headline text-4xl md:text-5xl mb-8">A family of <em>three generations</em> of tea growers.</h2>
            <p className="text-tea-beige/70 leading-relaxed font-light mb-6">
              Founded by Anika & Ravi Wijesinghe in tribute to their grandmother's
              ceremonial tea garden, Kuntha is the inheritance of a slow, deliberate
              way of living.
            </p>
            <p className="text-tea-beige/50 leading-relaxed font-light text-sm">
              Their philosophy: nothing rushed, nothing wasted, nothing imported that
              the island cannot give itself.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <p className="eyebrow mb-6 text-center">Philosophy</p>
          <blockquote className="headline text-3xl md:text-5xl text-center max-w-3xl mx-auto leading-tight">
            "We do not cook for hunger. We cook for the moment a guest forgets the
            shape of time."
          </blockquote>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <p className="eyebrow mb-10">A Timeline</p>
        <div className="grid md:grid-cols-4 gap-10">
          {[
            { y: "1924", t: "First leaves", d: "The family estate is planted in the Knuckles range." },
            { y: "1978", t: "The grandmother's garden", d: "Daily ceremonial tea is opened to villagers." },
            { y: "2019", t: "Kuntha begins", d: "A small twelve-seat counter opens in Colombo." },
            { y: "Today", t: "A house of rituals", d: "Tea, table, garden, journal — one continuous gesture." },
          ].map((s) => (
            <div key={s.y} className="border-t border-border pt-6">
              <p className="font-serif text-3xl text-cinnamon mb-3">{s.y}</p>
              <h4 className="font-serif text-xl mb-2">{s.t}</h4>
              <p className="text-sm text-tea-beige/50 font-light leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <Link to="/our-story" className="link-underline eyebrow text-cinnamon">Read the Full Story</Link>
        </div>
      </section>
    </Layout>
  );
}
