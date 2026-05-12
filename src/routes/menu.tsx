import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHeader } from "@/components/site/Layout";
import dishImg from "@/assets/dish-appam.jpg";
import afternoonTea from "@/assets/afternoon-tea.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Kunthaville · Sri Lankan Restaurant Singapore" },
      { name: "description", content: "Our à la carte menu of Sri Lankan plant-based dishes — appam, kothu, dosa, biryani, curries, daily specials and our signature Ceylonese Afternoon Tea." },
      { property: "og:title", content: "Menu — Kunthaville" },
      { property: "og:description", content: "Sri Lankan à la carte menu & Ceylonese afternoon tea." },
      { property: "og:image", content: dishImg },
    ],
  }),
  component: Menu,
});

type Item = { n: string; p: string; d?: string };
type Section = { name: string; intro?: string; items: Item[] };

const sections: Section[] = [
  {
    name: "Snacks",
    items: [
      { n: "Jackfruit cutlets", p: "$10", d: "Sri Lanka's favourite plant-based 'mock meat' cooked with potato and spices, wrapped in a crepe, crumbed and fried until golden and crispy." },
      { n: "Patties", p: "$8", d: "Flaky golden pastry filled with a fragrant medley of spiced vegetables — a refined take on a beloved Sri Lankan classic, reminiscent of Singapore's curry puff." },
      { n: "Beetroot cutlets", p: "$12", d: "Crispy outside, tender inside — a perfect blend of spices, herbs and a hint of chilli." },
      { n: "Vegan mutton rolls", p: "$10", d: "A Sri Lankan snack reimagined with plant-based mock meat, potato and spices, wrapped in a thin crepe, crumbed and fried golden brown." },
      { n: "Masala vadai", p: "$7", d: "Golden brown doughnuts of soaked chana dhal, onions, garlic, ginger and Sri Lankan spices." },
      { n: "Sweet potato porial", p: "$7", d: "Fried sweet potato fries coated in a special spice blend." },
      { n: "Potato porial", p: "$7", d: "Fried potato fries coated in a special spice blend." },
      { n: "Colonial cream of roasted butternut pumpkin", p: "$12", d: "Velvety roasted butternut pumpkin with ginger, turmeric and nutmeg — a rich tribute to colonial flavours, silky and soul-soothing." },
    ],
  },
  {
    name: "Appam Corner — Build Your Own",
    items: [
      { n: "All day appam", p: "$5", d: "A Sri Lankan favourite — fermented rice and coconut milk batter, soft and spongy in the centre with thin, crispy bowl-shaped edges." },
      { n: "Dutch oven gundappam", p: "$5", d: "Inspired by age-old Ceylon and Malabar recipes — coconut milk and ground rice, finished in a Dutch oven for delicate texture." },
      { n: "Sweet toppings", p: "$2", d: "Choice of jaggery & coconut milk, chocolate, strawberry, caramel or butterscotch." },
      { n: "Savoury toppings", p: "$2 – $4", d: "Poricha chambal $3 · Cheeni chambal $3 · Kaychef chutneys $2 · HerbYvore cheese & pepper $4." },
    ],
  },
  {
    name: "Chambals",
    items: [
      { n: "Cheeni chambal", p: "$3", d: "Caramelised onion — sweet, spicy and sour all at once, a Sri Lankan classic." },
      { n: "Green chambal", p: "$3", d: "Raw coconut, green chillies and spices." },
      { n: "Cucumber chambal", p: "$3", d: "Cucumber, onions and chillies in a coconut milk dressing." },
      { n: "Poricha chambal", p: "$3", d: "Coconut shavings with roasted red chillies and spices." },
      { n: "Mango chambal", p: "$3", d: "Homemade mango chambal with lime and tamarind." },
    ],
  },
  {
    name: "Mains",
    intro: "In Sri Lanka you'll find porial (fried), varuval (roasted), thuvaiyal (ground), chambal (sambol), kulumbu (gravy), masiyal (mashed), peratal (dry curry), varai (dry roasted with coconut), theeyal (fried till crispy). Each dish has its own story.",
    items: [
      { n: "Signature curry leaf coconut rice with matakkalppu palakai peratal", p: "$18", d: "Dry jackfruit curry, sautéed small green beans, mélange of lentils, raw mango chambal and cucumber chambal — fluffy Sri Lankan samba rice celebrating fresh flavours and textures." },
      { n: "Lemon rice with venthaya pundu kolumbo", p: "$12", d: "Tangy steamed rice with lemon, mixed spices, nuts and aromatic herbs — eaten on its own or with curries like the venthaya pundu kolumbu." },
      { n: "Iddiyapam with sothi, poricha & green chambal", p: "$10" },
      { n: "Steamed puttu with coconut shavings (2 pcs)", p: "$6", d: "Add-ons: banana slices & jaggery $2 · venthaya pundu kolumbu $4 · potato poriyal $3 · poricha chambal $3." },
      { n: "Vegetable kothu", p: "$10", d: "Kothu roti with mixed vegetables." },
      { n: "Briyani with brinjal sweet & sour pirratal", p: "$14", d: "Rice served with slow-cooked eggplant simmered with jaggery and spices — a unique sweet and sour brinjal curry." },
      { n: "Iddiyapam varai with spicy fried potato poriyal", p: "$12", d: "String hoppers stir-fried with spices, chillies and mixed vegetables, served with spicy fried potato poriyal." },
      { n: "Vegan mutton kothu", p: "$12", d: "Chopped roti tossed with vegan mutton curry, onions and spice — served with sliced cucumber." },
      { n: "Jaffna dosai with marakkari kolumbu & poricha chambal", p: "$8", d: "Smaller, thicker dosa with turmeric, onions, curry leaves and herbs — served pancake-style. Add green coconut chambal $3." },
    ],
  },
  {
    name: "Curries",
    items: [
      { n: "Jackfruit dry curry", p: "$14", d: "Tender raw jackfruit simmered to perfection in a dry curry, infused with roasted Sri Lankan spices." },
      { n: "Pavakka poriyal · bittergourd dry curry", p: "$12", d: "Bittergourd, onions and tomatoes cooked in the Sri Lankan style." },
      { n: "Vendaya pundu kolumbu", p: "$12", d: "Garlic-based spicy curry with fresh garlic, tomatoes, tamarind, onions and fenugreek (venthaya)." },
      { n: "Brinjal sweet & sour pirratal · eggplant moji", p: "$12", d: "Eggplant curry with roasted Sri Lankan spices." },
      { n: "Paruppu curry", p: "$8" },
      { n: "Vegetable curry", p: "$10" },
      { n: "Mock mutton perittal", p: "$10" },
      { n: "Vallanthandu poriyal", p: "$10" },
      { n: "Vallapoo poriyal", p: "$10" },
    ],
  },
  {
    name: "Mini Tiffins",
    items: [
      { n: "Iddiyapam with sothi & ichicha chambal", p: "$15", d: "Soft string hoppers with mild coconut milk curry (sothi) and spicy sambal — lightly stir-fried with spices, chillies and mixed vegetables." },
      { n: "Breakfast tiffin", p: "$15", d: "Mini Jaffna dosa, masala vadai and kesari, served with poricha sambal and vegetable curry." },
      { n: "Mini rice meal", p: "$15", d: "A trio of biryani rice, coconut rice and lemon rice, served with brinjal moju, jackfruit curry, vendaya kolumbu and crispy rice crackers." },
    ],
  },
  {
    name: "Daily Specials",
    items: [
      { n: "Kuntha's burger & fries", p: "$14", d: "Choice of mock mutton or vegetable patty · choice of crazy hot sauce (ask for daily selections)." },
      { n: "Roti prata with mock chicken curry", p: "$10", d: "Flaky, crispy roti prata served with a flavourful plant-based chicken curry." },
      { n: "Mee goreng", p: "$10", d: "Stir-fried yellow noodles with vegetables, spices and a touch of sweetness." },
      { n: "Laksa", p: "$10", d: "A rich, spicy coconut curry noodle soup with fresh vegetables and herbs." },
      { n: "Chicken rice", p: "$10", d: "Fragrant rice with 'mock chicken', house-made chilli sauce and a light soy dressing." },
    ],
  },
  {
    name: "Rice",
    items: [
      { n: "Sambal rice", p: "$5" },
      { n: "Biryani rice", p: "$6" },
      { n: "Coconut rice", p: "$8" },
      { n: "Lemon rice", p: "$9" },
    ],
  },
  {
    name: "Dessert",
    items: [
      { n: "Payasam", p: "$8", d: "Creamy Sri Lankan dessert of coconut milk, vermicelli, jaggery and cardamom, finished with cashews and sultanas." },
      { n: "Vegan wattalapam", p: "$8", d: "A dairy-free twist on the classic Sri Lankan spiced jaggery pudding." },
      { n: "Ceylon falooda", p: "$12", d: "Refreshing dessert of silky sago pearls and vibrant jellies in rich coconut cream." },
      { n: "Valaipala vaippan", p: "$8", d: "Traditional sweet banana fritters with coconut and jaggery." },
      { n: "Kesari", p: "$8", d: "Fragrant semolina pudding infused with saffron, cashews and raisins." },
      { n: "Rose jelly", p: "$7", d: "Delicate rose-scented jelly with subtle floral sweetness, served chilled." },
      { n: "Coconut & vanilla pudding", p: "$8", d: "Silky pudding with coconut cream and vanilla, served chilled." },
      { n: "Coconut & jaggery pancake", p: "$8", d: "Soft pancakes rolled with jaggery and coconut." },
    ],
  },
];

const TABS = ["À La Carte", "Afternoon Tea"] as const;

function Menu() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("À La Carte");

  return (
    <Layout>
      <PageHeader
        eyebrow="The Kitchen"
        title={<>A plant-based <em>Sri Lankan</em> menu.</>}
        subtitle="Halal-friendly, strictly plant-based — vegetarian and vegan. Wine and handcrafted cocktails available at our bar."
        image={dishImg}
      />

      <section className="px-6 md:px-12 max-w-6xl mx-auto pb-24">
        <div className="flex justify-center gap-2 mb-16">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] border transition-all ${
                tab === t
                  ? "bg-cinnamon text-warm-black border-cinnamon"
                  : "border-border text-tea-beige/70 hover:border-cinnamon/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "À La Carte" && (
          <div className="bg-card/40 border border-border rounded-sm p-8 md:p-14 space-y-16">
            <div className="text-center">
              <p className="eyebrow mb-3">À La Carte</p>
              <h2 className="headline text-3xl md:text-5xl">A menu in <em>movements</em>.</h2>
            </div>
            {sections.map((s) => (
              <div key={s.name}>
                <p className="eyebrow text-cinnamon mb-3">{s.name}</p>
                {s.intro && (
                  <p className="text-sm text-tea-beige/55 italic font-light leading-relaxed mb-8 max-w-2xl">
                    {s.intro}
                  </p>
                )}
                <div className="space-y-6">
                  {s.items.map((it) => (
                    <div key={it.n} className="group flex items-start justify-between gap-8 pb-5 border-b border-border last:border-0">
                      <div className="flex-1">
                        <h4 className="font-serif text-xl md:text-2xl mb-1 group-hover:text-cinnamon transition-colors">{it.n}</h4>
                        {it.d && <p className="text-sm text-tea-beige/55 font-light leading-relaxed">{it.d}</p>}
                      </div>
                      <span className="font-serif text-lg md:text-xl text-cinnamon whitespace-nowrap">{it.p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <p className="text-center text-xs text-tea-beige/40 max-w-md mx-auto leading-relaxed pt-6 border-t border-border">
              Strictly plant-based · halal-friendly. Please inform us of allergies
              at the time of reservation.
            </p>
          </div>
        )}

        {tab === "Afternoon Tea" && (
          <div className="grid md:grid-cols-12 gap-12 items-center bg-card/40 border border-border rounded-sm p-8 md:p-14">
            <div className="md:col-span-6 image-mask aspect-[4/5] rounded-sm">
              <img src={afternoonTea} alt="Kunthaville's Ceylonese afternoon tea" width={1600} height={1200} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="md:col-span-6">
              <p className="eyebrow mb-4">Kunthaville's Afternoon Tea · 3 – 5 pm</p>
              <h2 className="headline text-3xl md:text-5xl mb-8">
                Singapore's most unique <em>Ceylonese</em> afternoon tea.
              </h2>
              <p className="text-tea-beige/70 font-light leading-relaxed mb-6">
                Savour a vibrant selection of bites — beetroot cutlets, jackfruit
                balls, vegan 'mutton' rolls and spiced vegetable patties. Enjoy
                Sri Lankan street favourites such as chilli cheese toast, sweet
                and savoury Gundappams, and mini appams.
              </p>
              <p className="text-tea-beige/70 font-light leading-relaxed mb-8">
                For a modern touch, we've included a rich chocolate brownie and
                jaggery jelly in a shot glass. Paired with premium Ceylon Uva
                tea from 5,000 feet above sea level, served with chickpea milk
                and jaggery sugar — tradition with a twist.
              </p>
              <div className="flex items-center gap-6 pt-6 border-t border-border">
                <div>
                  <p className="eyebrow mb-1">Per person</p>
                  <p className="font-serif text-3xl text-cinnamon">$39</p>
                </div>
                <Link
                  to="/reservation"
                  className="ml-auto px-8 py-4 bg-cinnamon text-warm-black rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon/90 transition"
                >
                  Reserve Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
}
