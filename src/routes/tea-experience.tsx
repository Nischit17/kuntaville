import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import teaBlends from "@/assets/tea-blends.jpg";

export const Route = createFileRoute("/tea-experience")({
  head: () => ({
    meta: [
      { title: "Ceylon Tea Blends — Kunthaville" },
      { name: "description", content: "Finest Ceylon tea blends curated by Kuntha — Golden Tips, Silver Tips, Paris Rose, Moroccan Mint, Snow White Jasmine and Midnight Vanilla." },
      { property: "og:title", content: "Ceylon Tea Blends — Kunthaville" },
      { property: "og:description", content: "Premium Ceylon tea blends from Sri Lanka's finest estates." },
      { property: "og:image", content: teaBlends },
    ],
  }),
  component: TeaExp,
});

const blends = [
  {
    name: "Golden Tips",
    note: "Misted with the estate's finest golden brews while basking in the sun. This intricate, labour-intensive step requires years of expertise — making Golden Tips rarer, more prized and more exclusive than Silver Tips.",
  },
  {
    name: "Silver Tips",
    note: "The epitome of elegance — crafted exclusively from tender spring buds harvested from Ceylon's pristine highlands. A rare, unprocessed white tea of freshly sprouted leaf tips, dried under the tropical mountain sun. The finest grade of white tea.",
  },
  {
    name: "Paris Rose",
    note: "Inspired by Kuntha's time in the City of Love. A luxurious blend of Golden Tips white tea infused with edible red rose petals, blue cornflowers and a subtle hint of pure strawberry essence. Romance in every sip.",
  },
  {
    name: "Moroccan Mint",
    note: "A refined fusion of Silver Tips and premium green tea, blended with real mint leaves and delicate marigold petals. Refreshing, cooling, sophisticated — a homage to the exotic allure of Morocco.",
  },
  {
    name: "Snow White Jasmine",
    note: "A graceful blend of fragrant jasmine flowers, rare Silver Tips and vibrant green tea. Known to uplift the mood, ease stress and gently curb cravings — each sip a serene escape.",
  },
  {
    name: "Midnight Vanilla",
    note: "Lusciously smooth vanilla entwined with the opulence of Golden Tips and bold black tea pekoe, adorned with vibrant cornflowers and marigold petals. Rich, aromatic, golden in every sip.",
  },
];

function TeaExp() {
  return (
    <Layout>
      <PageHeader
        eyebrow="The Tea House"
        title={<>Finest <em>Ceylon Tea</em> blends, curated by Kuntha.</>}
        subtitle="Embark on a sensory voyage. Elevate your everyday tea ritual to an extraordinary experience."
        image={teaBlends}
      />

      {/* INTRO */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-4xl mx-auto space-y-6 text-tea-beige/75 font-light leading-relaxed">
        <p>
          Step into a world where passion meets tradition — where every cup tells a
          story of elegance, heritage and discovery. At Kunthaville, we invite you
          to indulge in our exclusive collection of Ceylon Tea blends, thoughtfully
          curated by Kuntha. A true tea connoisseur, Kuntha's love for tea is infused
          with an unparalleled understanding of the finest leaves from the lush
          plantations of Sri Lanka.
        </p>
        <p>
          Each blend is an artistic masterpiece, inspired by her travels and the
          rich tapestry of flavours she has encountered. Through her expertise and
          keen eye for the most premium tea tips, Kuntha has carefully selected the
          highest-quality leaves to create blends that are as exceptional as they
          are refined.
        </p>
        <p>
          For those who savour the finer things in life, Kunthaville's teas are a
          celebration of sophistication — an invitation to experience the true
          essence of Ceylon in every sip. Whether earthy and rich or delicate and
          fragrant, each cup is a journey, a ritual of timeless beauty.
        </p>
      </section>

      {/* BLENDS */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Tea Blends</p>
          <h2 className="headline text-4xl md:text-6xl">Six poured <em>poems</em>.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blends.map((t, i) => (
            <article key={t.name} className="group p-8 border border-border rounded-sm hover:border-cinnamon/60 transition-all bg-card/30 flex flex-col">
              <p className="eyebrow text-tea-beige/40 mb-4">{`0${i + 1} · Ceylon`}</p>
              <h4 className="font-serif text-3xl mb-4 group-hover:text-cinnamon transition-colors">{t.name}</h4>
              <p className="text-sm text-tea-beige/60 font-light leading-relaxed flex-1">{t.note}</p>
              <button className="mt-8 self-start eyebrow text-cinnamon link-underline">Buy Now</button>
            </article>
          ))}
        </div>
      </section>

      {/* AT-HOME CTA */}
      <section className="py-24 bg-card/40 border-y border-border text-center px-6">
        <p className="eyebrow mb-6">Kuntha at Home</p>
        <h2 className="headline text-3xl md:text-5xl max-w-2xl mx-auto">
          Bring the tea house <em>home</em>.
        </h2>
        <p className="mt-6 text-tea-beige/60 max-w-lg mx-auto font-light">
          Pair our Ceylon tea collection with handcrafted Sri Lankan chutneys,
          sauces and spices from Kuntha's own pantry.
        </p>
        <Link to="/kuntha-at-home" className="mt-10 inline-flex eyebrow text-cinnamon link-underline">
          Shop the Pantry
        </Link>
      </section>
    </Layout>
  );
}
