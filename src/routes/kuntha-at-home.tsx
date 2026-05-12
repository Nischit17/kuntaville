import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import sauces from "@/assets/sauces-chutneys.jpg";

export const Route = createFileRoute("/kuntha-at-home")({
  head: () => ({
    meta: [
      { title: "Kuntha at Home — Sri Lankan Sauces, Chutneys & Spices" },
      { name: "description", content: "Handcrafted Sri Lankan chutneys, sriracha hot sauces and spice pastes — made using traditional recipes by Kuntha." },
      { property: "og:title", content: "Kuntha at Home" },
      { property: "og:description", content: "Authentic Sri Lankan goodness — from Kuntha's kitchen to yours." },
      { property: "og:image", content: sauces },
    ],
  }),
  component: AtHome,
});

const sriracha = [
  { n: "Sriracha with Tomato & Naimiris", d: "Naimiris — Sri Lanka's small but mighty chilli, similar to scotch bonnet, with serious heat and a hint of natural sweetness. Blended with the rich, tangy taste of ripe tomatoes — bold yet balanced. Perfect for noodles, rice, grilled meats." },
  { n: "Sriracha with Lime, Lemongrass & Naimiris", d: "Fiery sriracha with the zesty brightness of lime, fragrant citrus notes of lemongrass and the intense spice of naimiris. A vibrant, complex blend of heat, citrus and herbal freshness." },
  { n: "Sriracha with Mango & Naimiris", d: "A vibrant tropical blend — natural sweetness of ripe mango with the fiery heat of naimiris. Layered, refreshing, ideal for grilled meats, seafood or tacos." },
  { n: "Sriracha Coconut & Naimiris", d: "Fiery sriracha with the creamy, tropical flavour of coconut and the intense spice of naimiris. Bold and balanced — a unique condiment for any dish." },
  { n: "Sriracha Tamarind & Naimiris", d: "Sriracha with the deep, sour complexity of tamarind, balanced against the heat of naimiris. A multi-layered sauce — heat, tang and depth in every drop." },
];

const chutneys = [
  { n: "Soursop Chutney", d: "Sweet, tangy and slightly spicy — soursop's pineapple-banana notes combined with spices and vinegar for an exotic twist on savoury and sweet dishes." },
  { n: "Rose Apple Chutney", d: "Crisp, subtly sweet rose apple with tangy and spicy elements. Fragrant, slightly floral, with a hint of heat — a delightful addition to any plate." },
  { n: "Pineapple Chutney with Cinnamon", d: "Vibrant, tangy-sweet pineapple complemented by the warm aromatic notes of cinnamon. Rich and tropical with a hint of spice." },
  { n: "Amberella Chutney with Cinnamon", d: "Tangy sweetness of the tropical amberella (June plum) blended with warm, aromatic cinnamon — fruity and spiced." },
  { n: "Date & Lime Chutney with Cinnamon", d: "Caramel-like sweetness of dates with the tangy brightness of lime and the warm touch of cinnamon. Sweet, tangy and spicy notes — perfect for sweet or savoury dishes." },
  { n: "Vegetarian Chilli Paste", d: "A flavourful, spicy condiment of chilli peppers, garlic, onions, tomatoes and spices. Versatile heat and depth for stir-fries, soups and sauces." },
];

function AtHome() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Kuntha at Home"
        title={<>From Kuntha's kitchen <em>to yours</em>.</>}
        subtitle="Authentic Sri Lankan goodness — a taste of Sri Lanka in every jar."
        image={sauces}
      />

      <section className="py-20 px-6 md:px-12 max-w-4xl mx-auto space-y-6 text-tea-beige/75 font-light leading-relaxed">
        <p>
          Welcome to Kuntha at Home — a taste of Sri Lanka in every jar. Kuntha's
          kitchen has always been filled with the aroma of sizzling spices,
          bubbling chutneys and stories passed down through generations. Now, she's
          bringing that same love and flavour into your home.
        </p>
        <p>
          Our handcrafted Sri Lankan chutneys, sauces and spices are made using
          traditional recipes and the finest ingredients, just like Kuntha grew up
          with. From fiery sriracha to rich chutney blends, each product is packed
          with bold, authentic flavours that bring a taste of Sri Lanka to your table.
        </p>
        <p>
          Every jar tells a story — of spice gardens, family feasts and Kuntha's
          deep passion for cooking. Bring home the warmth, the spice and the soul
          of Sri Lanka.
        </p>
      </section>

      {/* SAUCES */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
          <h2 className="headline text-4xl md:text-5xl">Sauces</h2>
          <p className="eyebrow text-tea-beige/40">01 — The Sriracha Collection</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sriracha.map((p, i) => (
            <article key={p.n} className="group p-8 border border-border rounded-sm hover:border-cinnamon/60 transition-all bg-card/30 flex flex-col">
              <p className="eyebrow text-tea-beige/40 mb-4">{`Sauce · 0${i + 1}`}</p>
              <h4 className="font-serif text-2xl mb-4 group-hover:text-cinnamon transition-colors">{p.n}</h4>
              <p className="text-sm text-tea-beige/60 font-light leading-relaxed flex-1">{p.d}</p>
              <button className="mt-8 self-start eyebrow text-cinnamon link-underline">Buy Now</button>
            </article>
          ))}
        </div>
      </section>

      {/* CHUTNEYS */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto bg-card/40 border-y border-border">
        <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
          <h2 className="headline text-4xl md:text-5xl">Chutneys</h2>
          <p className="eyebrow text-tea-beige/40">02 — The Pantry</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chutneys.map((p, i) => (
            <article key={p.n} className="group p-8 border border-border rounded-sm hover:border-cinnamon/60 transition-all bg-warm-black/30 flex flex-col">
              <p className="eyebrow text-tea-beige/40 mb-4">{`Chutney · 0${i + 1}`}</p>
              <h4 className="font-serif text-2xl mb-4 group-hover:text-cinnamon transition-colors">{p.n}</h4>
              <p className="text-sm text-tea-beige/60 font-light leading-relaxed flex-1">{p.d}</p>
              <button className="mt-8 self-start eyebrow text-cinnamon link-underline">Buy Now</button>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
